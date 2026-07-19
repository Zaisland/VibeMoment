import type {
  ExampleRecipe,
  GenerationRecord,
  OutputSize,
  Persona,
} from "./types";

export const initialPersonas: Persona[] = [
  {
    id: "fox",
    name: "Clover the fox",
    displayName: "Fox",
    image: "/assets/persona-fox.webp",
    resultImages: {
      landscape: "/assets/result-with-fox-landscape.webp",
      square: "/assets/result-with-fox-square.webp",
    },
  },
  {
    id: "dragon",
    name: "Blue the dragon",
    displayName: "Dragon",
    image: "/assets/persona-dragon.webp",
    resultImages: {},
  },
  {
    id: "sheep",
    name: "Mallow the sheep",
    displayName: "Cloud",
    image: "/assets/persona-sheep.webp",
    resultImages: {
      portrait: "/assets/result-with-sheep-portrait.webp",
    },
  },
  {
    id: "duck",
    name: "Pip the duck",
    displayName: "Duck",
    image: "/assets/persona-duck.webp",
    resultImages: {},
  },
  {
    id: "robot",
    name: "Milo the robot",
    displayName: "Robot",
    image: "/assets/persona-robot.webp",
    resultImages: {
      square: "/assets/result-with-robot-square.webp",
    },
  },
];

export const outputSizes: OutputSize[] = [
  { id: "landscape", label: "Landscape 4:3", dimensions: "2304 × 1728" },
  { id: "portrait", label: "Portrait 3:4", dimensions: "1728 × 2304" },
  { id: "square", label: "Square 1:1", dimensions: "2048 × 2048" },
];

export const textModelOptions = [
  "OpenAI · gpt-5.4-mini",
  "OpenAI · gpt-5.4",
  "Google AI · gemini-2.5-pro",
  "Google AI · gemini-2.5-flash",
] as const;

export const imageModelOptions = [
  "Google AI · gemini-2.5-flash-image",
  "Volcengine · doubao-seedream-4.5",
] as const;

export const defaultImagePrompt = [
  "Use {{life_photo}} as the locked scene.",
  "Place {{persona}} naturally into the moment.",
  "Follow {{moment_plan}} and {{instruction}}.",
  "Preserve identity, composition, readable text, and source details.",
].join("\n");

export const defaultTextPrompt = [
  "Study {{life_photo}} and identify the quiet, human moment.",
  "Plan a natural position for {{persona}} in the scene.",
  "Respect {{instruction}} and preserve the original atmosphere.",
  "Return a concise visual plan for image generation.",
].join("\n");

export const defaultScenePlan = {
  scene: "Preserve the original record store",
  personaPlacement: "Seated to the subject's left, on the same surface",
  interaction: "Calmly listening to the same record",
  composition: "Keep the subject, camera angle, and foreground records",
  lighting: "Match the warm window light and existing shadows",
} as const;

export const generatedImagePrompt = [
  "A cozy record store scene with warm window light.",
  "A young woman in a cream cable-knit sweater sits at a bins counter browsing records.",
  "A friendly Persona sits naturally on the same counter beside her, calmly sharing the moment.",
  "Preserve the original camera angle, foreground vinyl records, wall posters, plants, and realistic shadows.",
  "Photorealistic, intimate, quiet atmosphere.",
].join(" ");

function createExampleRecord(
  overrides: Partial<GenerationRecord> &
    Pick<
      GenerationRecord,
      | "id"
      | "personaId"
      | "personaName"
      | "personaImage"
      | "resultPhoto"
      | "outputSize"
      | "outputLabel"
      | "dimensions"
    >,
): GenerationRecord {
  return {
    source: "example",
    created: "Curated example",
    lifePhoto: "/assets/life-photo.webp",
    instruction: "Sit beside me and listen to the same record",
    textModel: textModelOptions[0],
    imageModel: imageModelOptions[0],
    scenePlan: { ...defaultScenePlan },
    imagePrompt: generatedImagePrompt,
    ...overrides,
  };
}

export const exampleRecipes: readonly ExampleRecipe[] = [
  {
    id: "fox-record-store",
    record: createExampleRecord({
      id: "EXAMPLE-01",
      personaId: "fox",
      personaName: "Fox",
      personaImage: "/assets/persona-fox.webp",
      resultPhoto: "/assets/result-with-fox-landscape.webp",
      outputSize: "landscape",
      outputLabel: "Landscape 4:3",
      dimensions: "2304 × 1728",
    }),
  },
  {
    id: "sheep-record-store",
    record: createExampleRecord({
      id: "EXAMPLE-02",
      personaId: "sheep",
      personaName: "Cloud",
      personaImage: "/assets/persona-sheep.webp",
      resultPhoto: "/assets/result-with-sheep-portrait.webp",
      outputSize: "portrait",
      outputLabel: "Portrait 3:4",
      dimensions: "1728 × 2304",
      scenePlan: {
        ...defaultScenePlan,
        personaPlacement: "Standing beside the subject near the record bins",
      },
    }),
  },
  {
    id: "robot-record-store",
    record: createExampleRecord({
      id: "EXAMPLE-03",
      personaId: "robot",
      personaName: "Robot",
      personaImage: "/assets/persona-robot.webp",
      resultPhoto: "/assets/result-with-robot-square.webp",
      outputSize: "square",
      outputLabel: "Square 1:1",
      dimensions: "2048 × 2048",
      scenePlan: {
        ...defaultScenePlan,
        personaPlacement: "Standing on the record counter beside the subject",
      },
    }),
  },
] as const;
