export type ModalTab = "workflow" | "models";

export type GenerationStatus = "idle" | "generating" | "complete";

export type OutputSizeId = "landscape" | "portrait" | "square";

export type AppView = "home" | "examples" | "creator";

export type GenerationSource = "example" | "current";

export interface Persona {
  id: string;
  name: string;
  displayName: string;
  image: string;
  resultImages: Partial<Record<OutputSizeId, string>>;
}

export interface OutputSize {
  id: OutputSizeId;
  label: string;
  dimensions: string;
}

export interface ScenePlan {
  scene: string;
  personaPlacement: string;
  interaction: string;
  composition: string;
  lighting: string;
}

export interface GenerationRecord {
  id: string;
  source: GenerationSource;
  created: string;
  lifePhoto: string;
  personaId: string;
  personaName: string;
  personaImage: string;
  resultPhoto: string;
  instruction: string;
  outputSize: OutputSizeId;
  outputLabel: string;
  dimensions: string;
  textModel: string;
  imageModel: string;
  scenePlan: ScenePlan;
  imagePrompt: string;
}

export interface ExampleRecipe {
  id: string;
  record: GenerationRecord;
}
