import { useEffect, useMemo, useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Tabs from "@radix-ui/react-tabs";
import {
  IconArrowRight,
  IconBraces,
  IconCheck,
  IconChevronRight,
  IconCircleFilled,
  IconDeviceFloppy,
  IconDotsVertical,
  IconFileDescription,
  IconHistory,
  IconPhoto,
  IconPhotoSpark,
  IconPlus,
  IconRefresh,
  IconSparkles,
  IconX,
} from "@tabler/icons-react";
import {
  defaultImagePrompt,
  defaultTextPrompt,
  imageModelOptions,
  textModelOptions,
} from "../data.js";

export type ControlCenterTab = "workflow" | "models";

export interface ControlCenterPersona {
  id: string;
  name: string;
  image: string;
}

export interface ControlCenterModalProps {
  initialTab: ControlCenterTab;
  lifePhoto: string;
  selectedPersona: string;
  personas: readonly ControlCenterPersona[];
  resultPhoto: string;
  textModel: string;
  imageModel: string;
  canRunPreview: boolean;
  onTextModelChange: (model: string) => void;
  onImageModelChange: (model: string) => void;
  onTestWorkflow: () => void;
  onClose: () => void;
}

type PromptType = "text" | "image";
type ModelType = "text" | "image";
type ModelMutation = "add" | "remove";
type ModelGroups = Record<string, string[]>;

const variableTokens = [
  "{{life_photo}}",
  "{{persona}}",
  "{{instruction}}",
  "{{moment_plan}}",
] as const;

interface SaveStateProps {
  isSaved: boolean;
}

function SaveState({ isSaved }: SaveStateProps) {
  return (
    <span className={`save-state ${isSaved ? "is-saved" : "has-changes"}`}>
      {isSaved ? (
        <IconCheck size={18} stroke={2} />
      ) : (
        <IconCircleFilled size={10} />
      )}
      {isSaved ? "Preview state saved" : "Draft preview changes"}
    </span>
  );
}

interface WorkflowPromptsTabProps {
  lifePhoto: string;
  persona: ControlCenterPersona;
  resultPhoto: string;
  textModel: string;
  imageModel: string;
  canRunPreview: boolean;
  onDirtyChange: (dirty: boolean) => void;
  onTestWorkflow: () => void;
}

interface WorkflowStep {
  number: string;
  title: string;
  subtitle: string;
  content: ReactNode;
}

function WorkflowPromptsTab({
  lifePhoto,
  persona,
  resultPhoto,
  textModel,
  imageModel,
  canRunPreview,
  onDirtyChange,
  onTestWorkflow,
}: WorkflowPromptsTabProps) {
  const [promptType, setPromptType] = useState<PromptType>("image");
  const [imagePrompt, setImagePrompt] = useState(defaultImagePrompt);
  const [textPrompt, setTextPrompt] = useState(defaultTextPrompt);
  const [isTesting, setIsTesting] = useState(false);
  const [showLastRun, setShowLastRun] = useState(false);

  const updatePrompt = (type: PromptType, nextValue: string) => {
    if (type === "image") {
      setImagePrompt(nextValue);
    } else {
      setTextPrompt(nextValue);
    }
    onDirtyChange(true);
  };

  const resetPrompt = () => {
    updatePrompt(
      promptType,
      promptType === "image" ? defaultImagePrompt : defaultTextPrompt,
    );
  };

  const saveTemplate = () => {
    onDirtyChange(false);
  };

  const testWorkflow = () => {
    setIsTesting(true);
    setShowLastRun(false);
    window.setTimeout(() => {
      setIsTesting(false);
      setShowLastRun(true);
      onTestWorkflow();
    }, 900);
  };

  const workflowSteps: WorkflowStep[] = [
    {
      number: "01",
      title: "Inputs",
      subtitle: "Life photo",
      content: (
        <div className="workflow-input-assets">
          <img src={lifePhoto} alt="Original scene input" />
          <span>Persona</span>
          <img src={persona.image} alt={`${persona.name} persona`} />
          <small>Preset · Upload · Random</small>
        </div>
      ),
    },
    {
      number: "02",
      title: "Plan moment",
      subtitle: "Simulated text step",
      content: (
        <div className="workflow-icon-content">
          <IconFileDescription size={70} stroke={1.25} />
          <IconSparkles className="workflow-spark" size={30} stroke={1.4} />
          <small>{textModel}</small>
          <button type="button" onClick={() => onDirtyChange(true)}>
            Configure model
          </button>
        </div>
      ),
    },
    {
      number: "03",
      title: "Image prompt",
      subtitle: "Prompt preview",
      content: (
        <div className="workflow-icon-content">
          <IconBraces size={76} stroke={1.2} />
        </div>
      ),
    },
    {
      number: "04",
      title: "Generate",
      subtitle: "Simulated image step",
      content: (
        <div className="workflow-icon-content">
          <IconPhotoSpark size={76} stroke={1.2} />
          <small>{imageModel}</small>
          <button type="button" onClick={() => onDirtyChange(true)}>
            Configure model
          </button>
        </div>
      ),
    },
    {
      number: "05",
      title: "Output",
      subtitle: "Bundled artwork",
      content: (
        <div className="workflow-output-asset">
          <img src={resultPhoto} alt="Generated output preview" />
          <small>Landscape 4:3 · 2304 × 1728</small>
        </div>
      ),
    },
  ];

  return (
    <div className="workflow-tab-panel">
      <div className="workflow-pipeline">
        {workflowSteps.map((step, index) => (
          <div className="pipeline-fragment" key={step.number}>
            <article className="workflow-card">
              <h3>
                <strong>{step.number}</strong>
                {step.title}
              </h3>
              {step.subtitle ? <p>{step.subtitle}</p> : null}
              <div className="workflow-card-content">{step.content}</div>
            </article>
            {index < workflowSteps.length - 1 ? (
              <IconArrowRight
                className="pipeline-arrow"
                size={34}
                stroke={1.2}
                aria-hidden="true"
              />
            ) : null}
          </div>
        ))}
      </div>

      <Tabs.Root
        value={promptType}
        onValueChange={(value) => setPromptType(value as PromptType)}
        asChild
      >
        <section className="prompt-section">
          <div className="prompt-section-header">
            <p className="eyebrow">Prompt templates</p>
            <div className="prompt-actions">
              <button type="button" onClick={resetPrompt}>
                <IconRefresh size={18} stroke={1.6} />
                Reset default
              </button>
              <button type="button" onClick={saveTemplate}>
                <IconDeviceFloppy size={18} stroke={1.6} />
                Save template
              </button>
            </div>
          </div>

          <Tabs.List className="prompt-tabs" aria-label="Prompt type">
            <Tabs.Trigger
              type="button"
              value="text"
              className={promptType === "text" ? "is-active" : ""}
            >
              Text prompt
            </Tabs.Trigger>
            <Tabs.Trigger
              type="button"
              value="image"
              className={promptType === "image" ? "is-active" : ""}
            >
              Image prompt
            </Tabs.Trigger>
          </Tabs.List>

          {(["text", "image"] as const).map((type) => {
            const value = type === "image" ? imagePrompt : textPrompt;

            return (
              <Tabs.Content className="prompt-editor" value={type} key={type}>
                <div className="line-numbers" aria-hidden="true">
                  {Array.from(
                    { length: value.split("\n").length },
                    (_, index) => index + 1,
                  ).map((lineNumber) => (
                    <span key={lineNumber}>{lineNumber}</span>
                  ))}
                </div>
                <textarea
                  aria-label={`${type} prompt template`}
                  spellCheck={false}
                  value={value}
                  onChange={(event) => updatePrompt(type, event.target.value)}
                />
                <aside className="available-variables">
                  <span>Available variables</span>
                  {variableTokens.map((token) => (
                    <button
                      type="button"
                      key={token}
                      onClick={() => updatePrompt(type, `${value}\n${token}`)}
                    >
                      {token}
                    </button>
                  ))}
                </aside>
              </Tabs.Content>
            );
          })}
        </section>
      </Tabs.Root>

      <div className="workflow-footer-actions">
        <button
          className="primary-modal-button"
          type="button"
          disabled={isTesting || !canRunPreview}
          onClick={testWorkflow}
        >
          <IconSparkles
            className={isTesting ? "spin-sparkle" : ""}
            size={21}
            stroke={1.6}
          />
          {!canRunPreview
            ? "No bundled result for this setup"
            : isTesting
              ? "Running preview…"
              : "Run workflow preview"}
        </button>
        <button
          className="secondary-modal-button"
          type="button"
          onClick={() => setShowLastRun((current) => !current)}
        >
          <IconHistory size={20} stroke={1.6} />
          View last preview
        </button>
        {showLastRun ? (
          <span className="inline-success" role="status">
            <IconCheck size={17} stroke={2} />
            Preview completed · no provider called
          </span>
        ) : null}
      </div>
    </div>
  );
}

interface ModelRowProps {
  name: string;
  isDefault: boolean;
  onSetDefault: () => void;
  onRemove: () => void;
  removable?: boolean;
}

function ModelRow({
  name,
  isDefault,
  onSetDefault,
  onRemove,
  removable = true,
}: ModelRowProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const commitSetDefault = () => {
    onSetDefault();
    setMenuOpen(false);
  };
  const commitRemove = () => {
    onRemove();
    setMenuOpen(false);
  };

  return (
    <div className="model-row">
      <span>{name}</span>
      <div className="model-row-actions">
        {isDefault ? <em>Default</em> : null}
        <DropdownMenu.Root open={menuOpen} onOpenChange={setMenuOpen}>
          <DropdownMenu.Trigger asChild>
            <button type="button" aria-label={`Actions for ${name}`}>
              <IconDotsVertical size={20} stroke={1.8} />
            </button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content
              className="model-menu"
              align="end"
              sideOffset={3}
              collisionPadding={8}
              style={{ position: "relative", top: "auto", right: "auto" }}
            >
              {!isDefault ? (
                <DropdownMenu.Item
                  asChild
                  onSelect={(event) => event.preventDefault()}
                >
                  <button
                    type="button"
                    onMouseDown={commitSetDefault}
                    onClickCapture={commitSetDefault}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        commitSetDefault();
                      }
                    }}
                  >
                    Set as default
                  </button>
                </DropdownMenu.Item>
              ) : null}
              {removable ? (
                <DropdownMenu.Item
                  asChild
                  onSelect={(event) => event.preventDefault()}
                >
                  <button
                    type="button"
                    onMouseDown={commitRemove}
                    onClickCapture={commitRemove}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        commitRemove();
                      }
                    }}
                  >
                    Remove
                  </button>
                </DropdownMenu.Item>
              ) : null}
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </div>
    </div>
  );
}

interface ProviderGroupProps {
  name: string;
  models: string[];
  defaultModel: string;
  onSetDefault: (model: string) => void;
  onAdd: () => void;
  onRemove: (model: string) => void;
}

function ProviderGroup({
  name,
  models,
  defaultModel,
  onSetDefault,
  onAdd,
  onRemove,
}: ProviderGroupProps) {
  return (
    <section className="provider-group">
      <div className="provider-heading">
        <h4>{name}</h4>
        <span>
          <IconCircleFilled size={9} />
          Preview catalog
        </span>
      </div>
      <div className="provider-models">
        {models.map((model) => (
          <ModelRow
            key={model}
            name={model}
            isDefault={model === defaultModel}
            onSetDefault={() => onSetDefault(model)}
            onRemove={() => onRemove(model)}
            removable={models.length > 1}
          />
        ))}
      </div>
      <button className="add-model-button" type="button" onClick={onAdd}>
        <IconPlus size={21} stroke={1.7} />
        Add model
      </button>
    </section>
  );
}

interface ModelsTabProps {
  textModel: string;
  imageModel: string;
  onTextModelChange: (model: string) => void;
  onImageModelChange: (model: string) => void;
  onDirtyChange: (dirty: boolean) => void;
}

function ModelsTab({
  textModel,
  imageModel,
  onTextModelChange,
  onImageModelChange,
  onDirtyChange,
}: ModelsTabProps) {
  const [textGroups, setTextGroups] = useState<ModelGroups>({
    OpenAI: ["gpt-5.4", "gpt-5.4-mini"],
    "Google AI": ["gemini-2.5-pro", "gemini-2.5-flash"],
  });
  const [imageGroups, setImageGroups] = useState<ModelGroups>({
    "Google AI": ["gemini-2.5-flash-image"],
    Volcengine: ["doubao-seedream-4.5"],
  });
  const [providerMessage, setProviderMessage] = useState("");

  const textDefaultName = textModel.split(" · ")[1] ?? "";
  const imageDefaultName = imageModel.split(" · ")[1] ?? "";

  const setDefaultText = (provider: string, model: string) => {
    onTextModelChange(`${provider} · ${model}`);
    onDirtyChange(true);
  };

  const setDefaultImage = (provider: string, model: string) => {
    onImageModelChange(`${provider} · ${model}`);
    onDirtyChange(true);
  };

  const mutateGroup = (
    type: ModelType,
    provider: string,
    action: ModelMutation,
    model?: string,
  ) => {
    const setter = type === "text" ? setTextGroups : setImageGroups;
    setter((current) => {
      const currentModels = current[provider] ?? [];
      const nextModels =
        action === "add"
          ? [...currentModels, `new-${currentModels.length + 1}`]
          : currentModels.filter((entry) => entry !== model);
      return { ...current, [provider]: nextModels };
    });
    onDirtyChange(true);
  };

  const changeTextModel = () => {
    const current = textModelOptions.indexOf(
      textModel as (typeof textModelOptions)[number],
    );
    const next =
      textModelOptions[(current + 1) % textModelOptions.length] ??
      textModelOptions[0];
    if (next) {
      onTextModelChange(next);
      onDirtyChange(true);
    }
  };

  const changeImageModel = () => {
    const current = imageModelOptions.indexOf(
      imageModel as (typeof imageModelOptions)[number],
    );
    const next =
      imageModelOptions[(current + 1) % imageModelOptions.length] ??
      imageModelOptions[0];
    if (next) {
      onImageModelChange(next);
      onDirtyChange(true);
    }
  };

  return (
    <div className="models-tab-panel">
      <p className="eyebrow">Default models</p>
      <div className="default-model-grid">
        <article>
          <div>
            <IconFileDescription size={21} stroke={1.6} />
            <span>Text model</span>
          </div>
          <strong>{textModel}</strong>
          <button type="button" onClick={changeTextModel}>
            Change
          </button>
        </article>
        <article>
          <div>
            <IconPhoto size={21} stroke={1.6} />
            <span>Image model</span>
          </div>
          <strong>{imageModel}</strong>
          <button type="button" onClick={changeImageModel}>
            Change
          </button>
        </article>
      </div>

      <div className="model-library">
        <section>
          <p className="eyebrow">Text models</p>
          {Object.entries(textGroups).map(([provider, models]) => (
            <ProviderGroup
              key={provider}
              name={provider}
              models={models}
              defaultModel={textDefaultName}
              onSetDefault={(model) => setDefaultText(provider, model)}
              onAdd={() => mutateGroup("text", provider, "add")}
              onRemove={(model) =>
                mutateGroup("text", provider, "remove", model)
              }
            />
          ))}
        </section>
        <section>
          <p className="eyebrow">Image models</p>
          {Object.entries(imageGroups).map(([provider, models]) => (
            <ProviderGroup
              key={provider}
              name={provider}
              models={models}
              defaultModel={imageDefaultName}
              onSetDefault={(model) => setDefaultImage(provider, model)}
              onAdd={() => mutateGroup("image", provider, "add")}
              onRemove={(model) =>
                mutateGroup("image", provider, "remove", model)
              }
            />
          ))}
        </section>
      </div>

      <section className="provider-connections">
        <p className="eyebrow">Provider previews</p>
        <div>
          {["OpenAI", "Google AI", "Volcengine"].map((provider) => (
            <button
              type="button"
              key={provider}
              onClick={() =>
                setProviderMessage(
                  `${provider} is shown with demo configuration only.`,
                )
              }
            >
              <strong>{provider}</strong>
              <span>
                <IconCircleFilled size={8} />
                Preview
              </span>
              <IconChevronRight size={19} stroke={1.6} />
            </button>
          ))}
        </div>
        <button
          className="manage-providers-link"
          type="button"
          onClick={() =>
            setProviderMessage(
              "Provider setup is not available in this UI preview.",
            )
          }
        >
          Preview provider setup
          <IconArrowRight size={17} stroke={1.7} />
        </button>
        {providerMessage ? (
          <span className="provider-message" role="status">
            {providerMessage}
          </span>
        ) : null}
      </section>
    </div>
  );
}

export function ControlCenterModal({
  initialTab,
  lifePhoto,
  selectedPersona,
  personas,
  resultPhoto,
  textModel,
  imageModel,
  canRunPreview,
  onTextModelChange,
  onImageModelChange,
  onTestWorkflow,
  onClose,
}: ControlCenterModalProps) {
  const [activeTab, setActiveTab] = useState<ControlCenterTab>(initialTab);
  const [isSaved, setIsSaved] = useState(true);

  const persona = useMemo(
    () => personas.find((entry) => entry.id === selectedPersona) ?? personas[0],
    [personas, selectedPersona],
  );

  useEffect(() => {
    document.body.classList.add("modal-open");
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, []);

  const switchTab = (tab: ControlCenterTab) => {
    setActiveTab(tab);
    setIsSaved(true);
  };

  if (!persona) {
    return null;
  }

  return (
    <Dialog.Root
      open
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay asChild>
          <div className="modal-backdrop">
            <Dialog.Content asChild>
              <Tabs.Root
                className={`control-center-modal modal-${activeTab}`}
                value={activeTab}
                onValueChange={(value) => switchTab(value as ControlCenterTab)}
              >
                <header className="modal-header">
                  <Dialog.Title asChild>
                    <h2 id="control-center-title">Control Center · Preview</h2>
                  </Dialog.Title>
                  <Tabs.List className="modal-tabs" aria-label="Control center">
                    <Tabs.Trigger
                      type="button"
                      value="workflow"
                      className={activeTab === "workflow" ? "is-active" : ""}
                    >
                      Workflow &amp; Prompts
                    </Tabs.Trigger>
                    <Tabs.Trigger
                      type="button"
                      value="models"
                      className={activeTab === "models" ? "is-active" : ""}
                    >
                      Models
                    </Tabs.Trigger>
                  </Tabs.List>
                  <div className="modal-header-actions">
                    <SaveState isSaved={isSaved} />
                    <Dialog.Close asChild>
                      <button
                        className="modal-close"
                        type="button"
                        aria-label="Close control center"
                      >
                        <IconX size={27} stroke={1.6} />
                      </button>
                    </Dialog.Close>
                  </div>
                </header>

                <Tabs.Content className="modal-content" value="workflow">
                  <WorkflowPromptsTab
                    lifePhoto={lifePhoto}
                    persona={persona}
                    resultPhoto={resultPhoto}
                    textModel={textModel}
                    imageModel={imageModel}
                    canRunPreview={canRunPreview}
                    onDirtyChange={(dirty) => setIsSaved(!dirty)}
                    onTestWorkflow={onTestWorkflow}
                  />
                </Tabs.Content>

                <Tabs.Content className="modal-content" value="models">
                  <ModelsTab
                    textModel={textModel}
                    imageModel={imageModel}
                    onTextModelChange={onTextModelChange}
                    onImageModelChange={onImageModelChange}
                    onDirtyChange={(dirty) => setIsSaved(!dirty)}
                  />
                </Tabs.Content>

                {activeTab === "models" ? (
                  <footer className="models-footer">
                    <span>Changes apply to new simulated generations.</span>
                    <button
                      className="primary-modal-button save-models-button"
                      type="button"
                      onClick={() => setIsSaved(true)}
                    >
                      Save preview changes
                    </button>
                  </footer>
                ) : null}
              </Tabs.Root>
            </Dialog.Content>
          </div>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
