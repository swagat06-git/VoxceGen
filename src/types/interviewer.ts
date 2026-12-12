export interface VoiceCloneEmbedding {
  embedding: string;
  shape: number[];
  dtype: string;
}

export interface Interviewer {
  id: bigint;
  user_id?: string | null;
  organization_id?: string | null;
  created_at: Date;
  name: string;
  rapport: number;
  exploration: number;
  empathy: number;
  speed: number;
  image: string;
  description: string;
  audio?: string | null;
  agent_id?: string | null;
  voice_id?: string | null;
  voice_clone_embedding?: VoiceCloneEmbedding | null;
  language_code?: string | null;
}
