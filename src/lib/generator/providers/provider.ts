import type {
  GeneratorResponse,
  NamingBrief,
  GeneratorProviderId,
} from "@/src/lib/generator/types";

export type GeneratorProvider = {
  id: GeneratorProviderId;
  generate: (brief: NamingBrief) => Promise<GeneratorResponse>;
};
