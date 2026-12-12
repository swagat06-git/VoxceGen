import { resolveTtsLanguage } from "@/lib/gnani-config";

const GNANI_BASE_URL = process.env.GNANI_BASE_URL || "https://api.vachana.ai";

function getGnaniApiKey(): string {
  const key = process.env.GNANI_API_KEY;
  if (!key) {
    throw new Error("GNANI_API_KEY is not configured in environment variables.");
  }

  return key;
}

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface VoiceCloneEmbedding {
  embedding: string;
  shape: number[];
  dtype: string;
}

export function extractJsonFromLlmText(raw: string): string {
  const trimmed = raw.trim();
  const fencedMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (fencedMatch?.[1]) {
    return fencedMatch[1].trim();
  }
  const firstBrace = trimmed.indexOf("{");
  const lastBrace = trimmed.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }

  return trimmed;
}

export async function gnaniChatCompletion(options: {
  messages: ChatMessage[];
  jsonMode?: boolean;
  maxTokens?: number;
  temperature?: number;
}): Promise<string> {
  const apiKey = getGnaniApiKey();
  const body: Record<string, unknown> = {
    model: "evon-v3.5",
    messages: options.messages,
    max_tokens: options.maxTokens ?? 2048,
    temperature: options.temperature ?? 0.4,
    reasoning_effort: "none",
  };

  if (options.jsonMode) {
    body.response_format = { type: "json_object" };
  }

  let response: Response | null = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    response = await fetch(`${GNANI_BASE_URL}/v1/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key-ID": apiKey,
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
    });
    if (response.status !== 429) {
      break;
    }
    await new Promise((resolve) => setTimeout(resolve, 1000 * (attempt + 1)));
  }

  if (!response || !response.ok) {
    const errorText = response ? await response.text() : "No response";
    throw new Error(`Gnani Evon LLM error (${response?.status ?? 0}): ${errorText}`);
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error("Gnani Evon LLM returned empty message content.");
  }

  return options.jsonMode ? extractJsonFromLlmText(content) : content;
}

export async function gnaniSpeechToText(options: {
  audioBlob: Blob;
  filename?: string;
  languageCode?: string;
}): Promise<{ transcript: string; detectedLanguageCode: string }> {
  const apiKey = getGnaniApiKey();
  const formData = new FormData();
  formData.append("audio_file", options.audioBlob, options.filename || "speech.wav");
  formData.append("model", "prisma-v3.0");
  formData.append("language_code", options.languageCode || "indic-auto");

  const response = await fetch(`${GNANI_BASE_URL}/stt/v3`, {
    method: "POST",
    headers: {
      "X-API-Key-ID": apiKey,
    },
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gnani Prisma STT error (${response.status}): ${errorText}`);
  }

  const data = await response.json();

  return {
    transcript: (data?.transcript || "").trim(),
    detectedLanguageCode: data?.detected_language_code || options.languageCode || "en-IN",
  };
}

export async function gnaniCreateVoiceCloneEmbedding(options: {
  audioBlob: Blob;
  filename?: string;
}): Promise<VoiceCloneEmbedding> {
  const apiKey = getGnaniApiKey();
  const formData = new FormData();
  formData.append("audio_file", options.audioBlob, options.filename || "reference.wav");

  const response = await fetch(`${GNANI_BASE_URL}/api/v1/tts/voice-clone/embeddings`, {
    method: "POST",
    headers: {
      "X-API-Key-ID": apiKey,
    },
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gnani Voice Clone error (${response.status}): ${errorText}`);
  }

  const data = await response.json();
  const embedding = data?.data?.voice_clone_embedding;
  if (!embedding?.embedding) {
    throw new Error("Gnani Voice Clone API did not return voice_clone_embedding.");
  }

  return embedding as VoiceCloneEmbedding;
}

export async function gnaniTextToSpeech(options: {
  text: string;
  voice?: string | null;
  languageCode?: string | null;
  speed?: number;
  speakerEmbedding?: VoiceCloneEmbedding | null;
}): Promise<{ audioBuffer: ArrayBuffer; contentType: string }> {
  const apiKey = getGnaniApiKey();
  const hasClone = Boolean(options.speakerEmbedding?.embedding);

  const payload: Record<string, unknown> = hasClone
    ? {
        text: options.text,
        model: "vachana-vc-v1",
        speaker_embedding: options.speakerEmbedding,
        audio_config: {
          sample_rate: 44100,
          encoding: "linear_pcm",
          container: "wav",
        },
      }
    : {
        text: options.text,
        voice: options.voice || "Shivani",
        model: "timbre-v3.0",
        language: resolveTtsLanguage(options.languageCode),
        audio_config: {
          container: "mp3",
          sample_rate: 24000,
          bitrate: "128k",
        },
      };

  const response = await fetch(`${GNANI_BASE_URL}/api/v1/tts/inference`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-API-Key-ID": apiKey,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gnani Timbre TTS error (${response.status}): ${errorText}`);
  }

  const audioBuffer = await response.arrayBuffer();
  const contentType =
    response.headers.get("content-type") || (hasClone ? "audio/wav" : "audio/mpeg");

  return { audioBuffer, contentType };
}
