/**
 * Lightweight browser microphone recorder that encodes 16 kHz mono 16-bit PCM WAV
 * for Gnani Prisma STT (/stt/v3) and Gnani Voice Cloning (/api/v1/tts/voice-clone/embeddings).
 */

function writeString(view: DataView, offset: number, str: string) {
  for (let i = 0; i < str.length; i++) {
    view.setUint8(offset + i, str.charCodeAt(i));
  }
}

export function encodeWavFromFloat32(samples: Float32Array, sampleRate: number): Blob {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);

  writeString(view, 0, "RIFF");
  view.setUint32(4, 36 + samples.length * 2, true);
  writeString(view, 8, "WAVE");
  writeString(view, 12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(view, 36, "data");
  view.setUint32(40, samples.length * 2, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
    offset += 2;
  }

  return new Blob([buffer], { type: "audio/wav" });
}

function downsampleBuffer(
  input: Float32Array,
  inputSampleRate: number,
  targetSampleRate: number,
): Float32Array {
  if (inputSampleRate === targetSampleRate) {
    return input;
  }
  const ratio = inputSampleRate / targetSampleRate;
  const newLength = Math.round(input.length / ratio);
  const result = new Float32Array(newLength);
  let offsetResult = 0;
  let offsetInput = 0;
  while (offsetResult < result.length) {
    const nextOffsetInput = Math.round((offsetResult + 1) * ratio);
    let accum = 0;
    let count = 0;
    for (let i = offsetInput; i < nextOffsetInput && i < input.length; i++) {
      accum += input[i];
      count++;
    }
    result[offsetResult] = count > 0 ? accum / count : 0;
    offsetResult++;
    offsetInput = nextOffsetInput;
  }

  return result;
}

export class WavMicRecorder {
  private stream: MediaStream | null = null;
  private audioContext: AudioContext | null = null;
  private source: MediaStreamAudioSourceNode | null = null;
  private processor: ScriptProcessorNode | null = null;
  private chunks: Float32Array[] = [];
  private sampleRate = 16000;
  private isRecording = false;
  private onLevel?: (level: number) => void;

  async start(onLevel?: (level: number) => void) {
    if (this.isRecording) {
      return;
    }
    this.chunks = [];
    this.onLevel = onLevel;

    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.audioContext = new AudioContext();
    this.sampleRate = this.audioContext.sampleRate;
    this.source = this.audioContext.createMediaStreamSource(this.stream);
    this.processor = this.audioContext.createScriptProcessor(4096, 1, 1);

    this.processor.onaudioprocess = (event) => {
      if (!this.isRecording) {
        return;
      }
      const input = event.inputBuffer.getChannelData(0);
      this.chunks.push(new Float32Array(input));
      if (this.onLevel) {
        let sum = 0;
        for (let i = 0; i < input.length; i++) {
          sum += input[i] * input[i];
        }
        const rms = Math.sqrt(sum / input.length);
        this.onLevel(Math.min(1, rms * 5));
      }
    };

    this.source.connect(this.processor);
    this.processor.connect(this.audioContext.destination);
    this.isRecording = true;
  }

  stop(): Blob | null {
    const chunks = this.stopChunks(0);

    return chunks[0] || null;
  }

  /**
   * Stops recording and returns 16 kHz mono WAV blobs split into segments of at most
   * `maxSecondsPerChunk` seconds (0 = single blob), respecting Gnani Prisma's 30s REST limit.
   */
  stopChunks(maxSecondsPerChunk = 25): Blob[] {
    if (!this.isRecording) {
      return [];
    }
    this.isRecording = false;

    this.processor?.disconnect();
    this.source?.disconnect();
    for (const track of this.stream?.getTracks() || []) {
      track.stop();
    }
    this.audioContext?.close().catch(() => {});

    const totalLength = this.chunks.reduce((acc, arr) => acc + arr.length, 0);
    if (totalLength === 0) {
      return [];
    }

    const merged = new Float32Array(totalLength);
    let offset = 0;
    for (const chunk of this.chunks) {
      merged.set(chunk, offset);
      offset += chunk.length;
    }

    const downsampled = downsampleBuffer(merged, this.sampleRate, 16000);
    this.chunks = [];
    this.stream = null;
    this.audioContext = null;
    this.source = null;
    this.processor = null;

    if (!maxSecondsPerChunk || maxSecondsPerChunk <= 0) {
      return [encodeWavFromFloat32(downsampled, 16000)];
    }

    const maxSamples = maxSecondsPerChunk * 16000;
    const blobs: Blob[] = [];
    for (let start = 0; start < downsampled.length; start += maxSamples) {
      const slice = downsampled.subarray(start, Math.min(start + maxSamples, downsampled.length));
      if (slice.length >= 1600) {
        blobs.push(encodeWavFromFloat32(slice, 16000));
      }
    }

    return blobs;
  }
}
