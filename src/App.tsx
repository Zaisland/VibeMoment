import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import { ControlCenterModal } from "./components/ControlCenterModal";
import { CreatorPanel } from "./components/CreatorPanel";
import { MomentLedger, ResultStage } from "./components/CreatorResult";
import { ExamplesPage } from "./components/ExamplesPage";
import { GenerationDetailsModal } from "./components/GenerationDetailsModal";
import { Header } from "./components/Header";
import { HomePage } from "./components/HomePage";
import { PreviewPanel } from "./components/PreviewPanel";
import { validateImageFile } from "./lib/fileValidation";
import {
  defaultScenePlan,
  exampleRecipes,
  generatedImagePrompt,
  imageModelOptions,
  initialPersonas,
  outputSizes,
  textModelOptions,
} from "./data";
import type {
  AppView,
  ExampleRecipe,
  GenerationRecord,
  GenerationStatus,
  ModalTab,
  OutputSizeId,
  Persona,
} from "./types";

const viewPaths: Record<AppView, string> = {
  home: "/",
  examples: "/examples",
  creator: "/create",
};

function viewFromPath(pathname: string): AppView {
  if (pathname.startsWith("/examples")) return "examples";
  if (pathname.startsWith("/create")) return "creator";
  return "home";
}

function resultForSelection(
  persona: Persona | undefined,
  outputSize: OutputSizeId,
): string | null {
  return persona?.resultImages[outputSize] ?? null;
}

export function App() {
  const [view, setView] = useState<AppView>(() =>
    viewFromPath(window.location.pathname),
  );
  const [modalTab, setModalTab] = useState<ModalTab | null>(null);
  const [generationDetails, setGenerationDetails] =
    useState<GenerationRecord | null>(null);
  const [lifePhoto, setLifePhoto] = useState("/assets/life-photo.webp");
  const [personas, setPersonas] = useState<Persona[]>(initialPersonas);
  const [selectedPersona, setSelectedPersona] = useState("fox");
  const [instruction, setInstruction] = useState(
    "Sit beside me and listen to the same record",
  );
  const [outputSize, setOutputSize] = useState<OutputSizeId>("square");
  const [textModel, setTextModel] = useState<string>(textModelOptions[0]);
  const [imageModel, setImageModel] = useState<string>(imageModelOptions[0]);
  const [generationStatus, setGenerationStatus] =
    useState<GenerationStatus>("idle");
  const [currentRecord, setCurrentRecord] = useState<GenerationRecord | null>(
    null,
  );
  const [lifePhotoUploadError, setLifePhotoUploadError] = useState("");
  const [personaUploadError, setPersonaUploadError] = useState("");
  const generationTimer = useRef<number | null>(null);
  const lifePhotoObjectUrl = useRef<string | null>(null);
  const personaObjectUrls = useRef<Set<string>>(new Set());
  const generationDetailsTrigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setView(viewFromPath(window.location.pathname));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(
    () => () => {
      if (generationTimer.current !== null) {
        window.clearTimeout(generationTimer.current);
      }
      if (lifePhotoObjectUrl.current) {
        URL.revokeObjectURL(lifePhotoObjectUrl.current);
      }
      personaObjectUrls.current.forEach((url) => {
        URL.revokeObjectURL(url);
      });
    },
    [],
  );

  useEffect(() => {
    const activePersonaImages = new Set(
      personas.map((persona) => persona.image),
    );

    personaObjectUrls.current.forEach((url) => {
      if (!activePersonaImages.has(url)) {
        URL.revokeObjectURL(url);
        personaObjectUrls.current.delete(url);
      }
    });
  }, [personas]);

  const navigate = useCallback((nextView: AppView) => {
    if (window.location.pathname !== viewPaths[nextView]) {
      window.history.pushState({}, "", viewPaths[nextView]);
    }
    setView(nextView);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const invalidateGeneration = useCallback(() => {
    if (generationTimer.current !== null) {
      window.clearTimeout(generationTimer.current);
      generationTimer.current = null;
    }
    setGenerationStatus("idle");
    setCurrentRecord(null);
  }, []);

  const startGeneration = useCallback(() => {
    if (generationTimer.current !== null) {
      window.clearTimeout(generationTimer.current);
    }

    const persona =
      personas.find((entry) => entry.id === selectedPersona) ?? personas[0];
    const size = outputSizes.find((entry) => entry.id === outputSize);
    if (!persona || !size) return;

    const resultPhoto = resultForSelection(persona, outputSize);
    if (!resultPhoto) return;

    setCurrentRecord(null);
    setGenerationStatus("generating");
    generationTimer.current = window.setTimeout(() => {
      setCurrentRecord({
        id: "MOMENT-01",
        source: "current",
        created: "Just now",
        lifePhoto,
        personaId: persona.id,
        personaName: persona.displayName,
        personaImage: persona.image,
        resultPhoto,
        instruction,
        outputSize,
        outputLabel: size.label,
        dimensions: size.dimensions,
        textModel,
        imageModel,
        scenePlan: { ...defaultScenePlan },
        imagePrompt: generatedImagePrompt.replace(
          "A friendly Persona",
          `A friendly ${persona.displayName}`,
        ),
      });
      setGenerationStatus("complete");
      generationTimer.current = null;
    }, 1400);
  }, [
    imageModel,
    instruction,
    lifePhoto,
    outputSize,
    personas,
    selectedPersona,
    textModel,
  ]);

  const handleLifePhotoUpload = async (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    const validation = await validateImageFile(file);
    if (!validation.valid) {
      setLifePhotoUploadError(validation.message);
      input.value = "";
      return;
    }

    setLifePhotoUploadError("");
    const nextPhotoUrl = URL.createObjectURL(file);
    if (lifePhotoObjectUrl.current) {
      URL.revokeObjectURL(lifePhotoObjectUrl.current);
    }
    lifePhotoObjectUrl.current = nextPhotoUrl;
    setLifePhoto(nextPhotoUrl);
    invalidateGeneration();
    input.value = "";
  };

  const handlePersonaUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    const validation = await validateImageFile(file);
    if (!validation.valid) {
      setPersonaUploadError(validation.message);
      input.value = "";
      return;
    }

    setPersonaUploadError("");
    const personaImageUrl = URL.createObjectURL(file);
    personaObjectUrls.current.add(personaImageUrl);
    const customPersona: Persona = {
      id: `custom-${Date.now()}`,
      name: file.name.replace(/\.[^.]+$/, "") || "Uploaded persona",
      displayName: file.name.replace(/\.[^.]+$/, "") || "Uploaded persona",
      image: personaImageUrl,
      resultImages: {},
    };
    setPersonas((current) => [customPersona, ...current].slice(0, 5));
    setSelectedPersona(customPersona.id);
    invalidateGeneration();
    input.value = "";
  };

  const surprisePersona = () => {
    const currentIndex = personas.findIndex(
      (persona) => persona.id === selectedPersona,
    );
    const nextIndex = (currentIndex + 2) % personas.length;
    const nextPersona = personas[nextIndex];
    setSelectedPersona(nextPersona.id);
    if (!nextPersona.resultImages[outputSize]) {
      const firstSupportedSize = Object.keys(nextPersona.resultImages)[0] as
        OutputSizeId | undefined;
      if (firstSupportedSize) setOutputSize(firstSupportedSize);
    }
    invalidateGeneration();
  };

  const openControlCenter = (tab: ModalTab) => {
    setGenerationDetails(null);
    setModalTab(tab);
  };

  const openGenerationDetails = (record: GenerationRecord) => {
    generationDetailsTrigger.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setModalTab(null);
    setGenerationDetails(record);
  };

  const closeGenerationDetails = () => {
    const trigger = generationDetailsTrigger.current;
    setGenerationDetails(null);
    window.requestAnimationFrame(() => {
      if (trigger?.isConnected) {
        trigger.focus();
      }
      generationDetailsTrigger.current = null;
    });
  };

  const createFromScratch = () => {
    if (lifePhotoObjectUrl.current) {
      URL.revokeObjectURL(lifePhotoObjectUrl.current);
      lifePhotoObjectUrl.current = null;
    }
    setLifePhoto("/assets/life-photo.webp");
    setSelectedPersona("fox");
    setInstruction("Sit beside me and listen to the same record");
    setOutputSize("square");
    invalidateGeneration();
    navigate("creator");
  };

  const useRecipe = (recipe: ExampleRecipe) => {
    const { record } = recipe;
    if (lifePhotoObjectUrl.current) {
      URL.revokeObjectURL(lifePhotoObjectUrl.current);
      lifePhotoObjectUrl.current = null;
    }
    setLifePhoto(record.lifePhoto);
    setSelectedPersona(record.personaId);
    setInstruction(record.instruction);
    setOutputSize(record.outputSize);
    setTextModel(record.textModel);
    setImageModel(record.imageModel);
    invalidateGeneration();
    navigate("creator");
  };

  const activePersona = personas.find(
    (persona) => persona.id === selectedPersona,
  );
  const selectedResultPhoto = resultForSelection(activePersona, outputSize);

  const creatorPanel = (
    <CreatorPanel
      lifePhoto={lifePhoto}
      personas={personas}
      selectedPersona={selectedPersona}
      instruction={instruction}
      outputSize={outputSize}
      textModel={textModel}
      imageModel={imageModel}
      textModelOptions={textModelOptions}
      imageModelOptions={imageModelOptions}
      generationStatus={generationStatus}
      canGenerate={selectedResultPhoto !== null}
      showQuickStart={false}
      lifePhotoUploadError={lifePhotoUploadError}
      personaUploadError={personaUploadError}
      onLifePhotoUpload={handleLifePhotoUpload}
      onPersonaUpload={handlePersonaUpload}
      onSelectPersona={(id) => {
        setSelectedPersona(id);
        const persona = personas.find((entry) => entry.id === id);
        if (persona && !persona.resultImages[outputSize]) {
          const firstSupportedSize = Object.keys(persona.resultImages)[0] as
            OutputSizeId | undefined;
          if (firstSupportedSize) setOutputSize(firstSupportedSize);
        }
        invalidateGeneration();
      }}
      onSurprise={surprisePersona}
      onInstructionChange={(value) => {
        setInstruction(value);
        invalidateGeneration();
      }}
      onOutputSizeChange={(value) => {
        setOutputSize(value);
        invalidateGeneration();
      }}
      onTextModelChange={(value) => {
        setTextModel(value);
        invalidateGeneration();
      }}
      onImageModelChange={(value) => {
        setImageModel(value);
        invalidateGeneration();
      }}
      onOpenModels={() => openControlCenter("models")}
      onGenerate={startGeneration}
    />
  );

  const fallbackResultPhoto = selectedResultPhoto ?? lifePhoto;

  return (
    <div className={`app-shell app-view-${view}`}>
      <Header
        activeView={view}
        onNavigate={navigate}
        onOpenWorkflow={() => openControlCenter("workflow")}
        onOpenModels={() => openControlCenter("models")}
      />

      {view === "home" ? (
        <HomePage
          onCreate={createFromScratch}
          onBrowseExamples={() => navigate("examples")}
        />
      ) : null}

      {view === "examples" ? (
        <ExamplesPage
          recipes={exampleRecipes}
          onCreateFromScratch={createFromScratch}
          onUseSetup={useRecipe}
          onViewDetails={openGenerationDetails}
        />
      ) : null}

      {view === "creator" ? (
        generationStatus === "complete" && currentRecord ? (
          <main className="creator-result-workspace">
            {creatorPanel}
            <ResultStage record={currentRecord} />
            <MomentLedger
              record={currentRecord}
              onOpenDetails={() => openGenerationDetails(currentRecord)}
              onGenerateAgain={startGeneration}
            />
          </main>
        ) : (
          <main className="workspace creator-preview-workspace">
            {creatorPanel}
            <PreviewPanel
              lifePhoto={lifePhoto}
              resultPhoto={fallbackResultPhoto}
              generationStatus={generationStatus}
              outputSize={outputSize}
              generationAvailable={selectedResultPhoto !== null}
              showQuickStart={false}
              onDismissQuickStart={() => undefined}
              onOpenWorkflow={() => openControlCenter("workflow")}
            />
          </main>
        )
      ) : null}

      {modalTab ? (
        <ControlCenterModal
          initialTab={modalTab}
          lifePhoto={lifePhoto}
          selectedPersona={selectedPersona}
          personas={personas}
          resultPhoto={currentRecord?.resultPhoto ?? fallbackResultPhoto}
          textModel={textModel}
          imageModel={imageModel}
          canRunPreview={selectedResultPhoto !== null}
          onTextModelChange={setTextModel}
          onImageModelChange={setImageModel}
          onTestWorkflow={startGeneration}
          onClose={() => setModalTab(null)}
        />
      ) : null}

      {generationDetails ? (
        <GenerationDetailsModal
          record={generationDetails}
          onClose={closeGenerationDetails}
        />
      ) : null}
    </div>
  );
}
