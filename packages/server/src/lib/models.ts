import { anthropic } from "@ai-sdk/anthropic";
import { createOpenAI, openai } from "@ai-sdk/openai";
import {
  findSupportedChatModel,
  type SupportedChatModel,
  type SupportedChatModelDefinition,
  type SupportedChatModelId,
  type SupportedProvider,
} from "@nightcode/shared";
import type { ProviderOptions } from "@ai-sdk/provider-utils";
import type { LanguageModel } from "ai";

type AnthropicModelId = Extract<SupportedChatModel, { provider: "anthropic" }>["id"];
type OpenAIModelId = Extract<SupportedChatModel, { provider: "openai" }>["id"];

export type ResolvedModel = {
  model: LanguageModel;
  provider: SupportedProvider;
  modelId: SupportedChatModelId;
  providerOptions?: ProviderOptions;
};

const ANTHROPIC_PROVIDER_OPTIONS: Partial<Record<AnthropicModelId, ProviderOptions>> = {
  "claude-opus-4-6": {
    anthropic: {
      thinking: {
        type: "enabled",
        budgetTokens: 10000,
      }
    },
  },
  "claude-sonnet-4-6": {
    anthropic: {
      thinking: {
        type: "enabled",
        budgetTokens: 10000,
      },
    },
  },
};

const OPENAI_PROVIDER_OPTIONS: Partial<Record<OpenAIModelId, ProviderOptions>> = {
  "gpt-5.4": {
    openai: {
      thinking: {
        reasoningSummary: "detailed",
      }
    },
  },
};

type OpenAICompatibleProviderConfig = {
  name: string;
  baseURL: string;
  apiKey: string | undefined;
};

const OPENAI_COMPATIBLE_PROVIDERS: Record<string, OpenAICompatibleProviderConfig> = {
  google: {
    name: "google",
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
  },
  deepseek: {
    name: "deepseek",
    baseURL: "https://api.deepseek.com/v1",
    apiKey: process.env.DEEPSEEK_API_KEY,
  },
  groq: {
    name: "groq",
    baseURL: "https://api.groq.com/openai/v1",
    apiKey: process.env.GROQ_API_KEY,
  },
  mistral: {
    name: "mistral",
    baseURL: "https://api.mistral.ai/v1",
    apiKey: process.env.MISTRAL_API_KEY,
  },
  dashscope: {
    name: "dashscope",
    baseURL: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    apiKey: process.env.DASHSCOPE_API_KEY,
  },
  cerebras: {
    name: "cerebras",
    baseURL: "https://api.cerebras.ai/v1",
    apiKey: process.env.CEREBRAS_API_KEY,
  },
  openrouter: {
    name: "openrouter",
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
  },
  togetherai: {
    name: "togetherai",
    baseURL: "https://api.together.xyz/v1",
    apiKey: process.env.TOGETHERAI_API_KEY,
  },
  huggingface: {
    name: "huggingface",
    baseURL: "https://router.huggingface.co/v1",
    apiKey: process.env.HUGGINGFACE_API_KEY,
  },
};

function assertUnsupportedProvider(provider: never): never {
  throw new Error(`Unsupported provider: ${provider}`);
};

function getProviderModelId(model: SupportedChatModelDefinition): string {
  return model.providerModelId ?? model.id;
};

function resolveAnthropicModel(model: SupportedChatModel): ResolvedModel {
  const modelId = model.id as AnthropicModelId;

  return {
    model: anthropic(getProviderModelId(model)),
    provider: "anthropic",
    modelId,
    providerOptions: ANTHROPIC_PROVIDER_OPTIONS[modelId],
  };
};

function resolveOpenAIModel(model: SupportedChatModel): ResolvedModel {
  const modelId = model.id as OpenAIModelId;

  return {
    model: openai(getProviderModelId(model)),
    provider: "openai",
    modelId,
    providerOptions: OPENAI_PROVIDER_OPTIONS[modelId],
  };
};

function resolveOpenAICompatibleModel(
  model: SupportedChatModel,
  provider: SupportedProvider,
): ResolvedModel {
  const config = OPENAI_COMPATIBLE_PROVIDERS[provider];

  if (!config) {
    throw new Error(`No OpenAI-compatible config for provider: ${provider}`);
  }

  const providerInstance = createOpenAI({
    name: config.name,
    baseURL: config.baseURL,
    apiKey: config.apiKey,
  });

  return {
    model: providerInstance(getProviderModelId(model)),
    provider,
    modelId: model.id,
  };
};

function resolveSupportedChatModel(model: SupportedChatModel): ResolvedModel {
  const provider = model.provider;

  switch (provider) {
    case "anthropic":
      return resolveAnthropicModel(model);
    case "openai":
      return resolveOpenAIModel(model);
    case "google":
    case "deepseek":
    case "groq":
    case "mistral":
    case "dashscope":
    case "cerebras":
    case "openrouter":
    case "togetherai":
    case "huggingface":
      return resolveOpenAICompatibleModel(model, provider);
    default:
      return assertUnsupportedProvider(provider);
  }
};

export function isSupportedChatModel(modelId: string): modelId is SupportedChatModelId {
  return findSupportedChatModel(modelId) != null;
};

export function resolveChatModel(modelId: string): ResolvedModel {
  const model = findSupportedChatModel(modelId);
  if (!model) {
    throw new Error(`Unsupported model: ${modelId}`);
  }

  return resolveSupportedChatModel(model);
};
