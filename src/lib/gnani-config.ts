export interface GnaniLanguageOption {
  code: string;
  label: string;
  ttsLanguage: string;
}

export const GNANI_LANGUAGES: GnaniLanguageOption[] = [
  { code: "indic-auto", label: "Auto-Detect (English & Indian Languages)", ttsLanguage: "en-IN" },
  { code: "en-IN", label: "English (India)", ttsLanguage: "en-IN" },
  { code: "hi-IN", label: "Hindi (हिन्दी)", ttsLanguage: "hi-IN" },
  { code: "bn-IN", label: "Bengali (বাংলা)", ttsLanguage: "bn-IN" },
  { code: "ta-IN", label: "Tamil (தமிழ்)", ttsLanguage: "ta-IN" },
  { code: "te-IN", label: "Telugu (తెలుగు)", ttsLanguage: "te-IN" },
  { code: "kn-IN", label: "Kannada (ಕನ್ನಡ)", ttsLanguage: "kn-IN" },
  { code: "ml-IN", label: "Malayalam (മലയാളം)", ttsLanguage: "ml-IN" },
  { code: "mr-IN", label: "Marathi (मराठी)", ttsLanguage: "mr-IN" },
  { code: "gu-IN", label: "Gujarati (ગુજરાતી)", ttsLanguage: "gu-IN" },
  { code: "pa-IN", label: "Punjabi (ਪੰਜਾਬੀ)", ttsLanguage: "pa-IN" },
];

export const GNANI_TIMBRE_VOICES = [
  { id: "Shivani", label: "Shivani (Warm, Clear - Female)" },
  { id: "Devansh", label: "Devansh (Calm, Empathetic - Male)" },
  { id: "Anitasingh", label: "Anita Singh (Professional - Female)" },
  { id: "Rakesh", label: "Rakesh (Confident - Male)" },
  { id: "Sneha", label: "Sneha (Friendly - Female)" },
  { id: "Arko", label: "Arko (Conversational - Male)" },
  { id: "Priyasharm", label: "Priya Sharma (Articulate - Female)" },
  { id: "Rahulmehta", label: "Rahul Mehta (Measured - Male)" },
  { id: "Swathi", label: "Swathi (Expressive - Female)" },
  { id: "Vikramdasu", label: "Vikram Dasu (Crisp - Male)" },
] as const;

export function resolveTtsLanguage(languageCode?: string | null): string {
  if (!languageCode || languageCode === "indic-auto") {
    return "en-IN";
  }
  const match = GNANI_LANGUAGES.find((lang) => lang.code === languageCode);

  return match ? match.ttsLanguage : "en-IN";
}
