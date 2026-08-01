export type ModelPricing = {
  inputUsdPerMillionTokens: number;
  outputUsdPerMillionTokens: number;
};

export type SupportedProvider =
  | "anthropic"
  | "openai"
  | "google"
  | "deepseek"
  | "groq"
  | "mistral"
  | "dashscope"
  | "cerebras"
  | "openrouter"
  | "togetherai"
  | "huggingface";

export type SupportedChatModelDefinition = {
  id: string;
  provider: SupportedProvider;
  pricing: ModelPricing;
  providerModelId?: string;
};

export const SUPPORTED_CHAT_MODELS = [
  {
    id: "claude-sonnet-4-6",
    provider: "anthropic",
    pricing: {
      inputUsdPerMillionTokens: 3,
      outputUsdPerMillionTokens: 15,
    },
  },
  {
    id: "claude-haiku-4-5",
    provider: "anthropic",
    pricing: {
      inputUsdPerMillionTokens: 1,
      outputUsdPerMillionTokens: 5,
    },
  },
  {
    id: "claude-opus-4-6",
    provider: "anthropic",
    pricing: {
      inputUsdPerMillionTokens: 5,
      outputUsdPerMillionTokens: 25,
    },
  },
  {
    id: "gpt-5.4",
    provider: "openai",
    pricing: {
      inputUsdPerMillionTokens: 2.5,
      outputUsdPerMillionTokens: 15,
    },
  },
  {
    id: "gpt-5.4-mini",
    provider: "openai",
    pricing: {
      inputUsdPerMillionTokens: 0.75,
      outputUsdPerMillionTokens: 4.5,
    },
  },
  {
    id: "gpt-5.4-nano",
    provider: "openai",
    pricing: {
      inputUsdPerMillionTokens: 0.2,
      outputUsdPerMillionTokens: 1.25,
    },
  },
  {
    id: "gemini-3.5-flash",
    provider: "google",
    pricing: {
      inputUsdPerMillionTokens: 0.1,
      outputUsdPerMillionTokens: 0.4,
    },
  },
  {
    id: "deepseek-chat",
    provider: "deepseek",
    pricing: {
      inputUsdPerMillionTokens: 0.28,
      outputUsdPerMillionTokens: 0.42,
    },
  },
  {
    id: "llama-4-scout",
    provider: "groq",
    pricing: {
      inputUsdPerMillionTokens: 0.15,
      outputUsdPerMillionTokens: 0.6,
    },
  },
  {
    id: "mistral-small-latest",
    provider: "mistral",
    pricing: {
      inputUsdPerMillionTokens: 0.2,
      outputUsdPerMillionTokens: 0.6,
    },
  },
  {
    id: "qwen-plus",
    provider: "dashscope",
    pricing: {
      inputUsdPerMillionTokens: 0.5,
      outputUsdPerMillionTokens: 1.6,
    },
  },
  {
    id: "llama-3.3-70b",
    provider: "cerebras",
    pricing: {
      inputUsdPerMillionTokens: 0.85,
      outputUsdPerMillionTokens: 1.2,
    },
  },
  {
    id: "llama-3.3-70b-instruct",
    providerModelId: "meta-llama/llama-3.3-70b-instruct",
    provider: "openrouter",
    pricing: {
      inputUsdPerMillionTokens: 0.88,
      outputUsdPerMillionTokens: 0.88,
    },
  },
  {
    id: "llama-3.3-70b-turbo",
    providerModelId: "meta-llama/Llama-3.3-70B-Instruct-Turbo",
    provider: "togetherai",
    pricing: {
      inputUsdPerMillionTokens: 0.88,
      outputUsdPerMillionTokens: 0.88,
    },
  },
  {
    id: "mistral-small-3.1-24b",
    providerModelId: "mistralai/Mistral-Small-3.1-24B-Instruct-2503",
    provider: "huggingface",
    pricing: {
      inputUsdPerMillionTokens: 0.15,
      outputUsdPerMillionTokens: 0.6,
    },
  },
] as const satisfies readonly SupportedChatModelDefinition[];

export type SupportedChatModel = (typeof SUPPORTED_CHAT_MODELS)[number];
export type SupportedChatModelId = SupportedChatModel["id"];

export function findSupportedChatModel(modelId: string) {
  return SUPPORTED_CHAT_MODELS.find((model) => model.id === modelId);
}

export const DEFAULT_CHAT_MODEL_ID: SupportedChatModelId = "claude-opus-4-6";
