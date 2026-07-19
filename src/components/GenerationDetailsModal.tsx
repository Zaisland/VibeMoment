import { useEffect, useMemo, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import type { TablerIcon } from "@tabler/icons-react";
import {
  IconBulb,
  IconCheck,
  IconCopy,
  IconPhoto,
  IconPhotoSpark,
  IconSparkles,
  IconX,
} from "@tabler/icons-react";
import type { GenerationRecord } from "../types";

type DetailStep = "inputs" | "plan" | "request" | "output";

interface DetailStepDefinition {
  id: DetailStep;
  label: string;
  meta: (record: GenerationRecord) => string;
  icon: TablerIcon;
}

const detailSteps: readonly DetailStepDefinition[] = [
  {
    id: "inputs",
    label: "Inputs",
    meta: () => "Life photo + Persona",
    icon: IconPhoto,
  },
  {
    id: "plan",
    label: "Plan moment",
    meta: (record) => `Selected · ${record.textModel}`,
    icon: IconBulb,
  },
  {
    id: "request",
    label: "Image request",
    meta: (record) => `Selected · ${record.imageModel}`,
    icon: IconSparkles,
  },
  {
    id: "output",
    label: "Output",
    meta: (record) => record.dimensions,
    icon: IconPhotoSpark,
  },
] as const;

interface GenerationDetailsModalProps {
  record: GenerationRecord;
  onClose: () => void;
}

export function GenerationDetailsModal({
  record,
  onClose,
}: GenerationDetailsModalProps) {
  const [activeStep, setActiveStep] = useState<DetailStep>("plan");
  const [copied, setCopied] = useState<"prompt" | "details" | null>(null);

  useEffect(() => {
    document.body.classList.add("modal-open");
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, []);

  const copyText = async (value: string, target: "prompt" | "details") => {
    await navigator.clipboard?.writeText(value);
    setCopied(target);
    window.setTimeout(() => setCopied(null), 1400);
  };

  const detailsText = useMemo(
    () =>
      [
        "Simulation preview — no AI provider was called",
        `Inputs: ${record.personaName} · ${record.instruction}`,
        `Scene: ${record.scenePlan.scene}`,
        `Placement: ${record.scenePlan.personaPlacement}`,
        `Interaction: ${record.scenePlan.interaction}`,
        `Image request: ${record.imagePrompt}`,
        `Output: ${record.outputLabel} · ${record.dimensions}`,
      ].join("\n"),
    [record],
  );

  return (
    <Dialog.Root
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="generation-details-backdrop" />
        <Dialog.Content
          className="generation-details-modal"
          aria-describedby="generation-details-description"
        >
          <header className="generation-details-header">
            <div>
              <Dialog.Title>Generation details</Dialog.Title>
              <Dialog.Description id="generation-details-description">
                Simulation preview · no AI provider was called
              </Dialog.Description>
            </div>
            <div className="generation-details-meta">
              <span>
                <i aria-hidden="true" />
                Simulated
              </span>
              <small>
                Source ·{" "}
                {record.source === "example"
                  ? "Bundled example"
                  : "Timed UI preview"}
                <br />
                {record.created}
              </small>
            </div>
            <Dialog.Close asChild>
              <button type="button" aria-label="Close generation details">
                <IconX size={24} stroke={1.6} />
              </button>
            </Dialog.Close>
          </header>

          <div className="generation-details-body">
            <nav className="generation-step-nav" aria-label="Generation stages">
              {detailSteps.map((step, index) => {
                const StepIcon = step.icon;
                return (
                  <button
                    className={activeStep === step.id ? "is-active" : ""}
                    type="button"
                    key={step.id}
                    aria-pressed={activeStep === step.id}
                    onClick={() => setActiveStep(step.id)}
                  >
                    <span className="generation-step-icon">
                      <StepIcon size={23} stroke={1.45} />
                    </span>
                    <span className="generation-step-number">{index + 1}</span>
                    <span>
                      <strong>{step.label}</strong>
                      <small>{step.meta(record)}</small>
                    </span>
                    <IconCheck
                      className="generation-step-check"
                      size={19}
                      stroke={2.1}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </nav>

            <section className="generation-step-content">
              {activeStep === "inputs" ? (
                <div className="generation-inputs-panel">
                  <p className="detail-overline">Generation input</p>
                  <h2>Life photo + Persona</h2>
                  <div className="detail-input-equation">
                    <img src={record.lifePhoto} alt="Original scene input" />
                    <span aria-hidden="true">+</span>
                    <img
                      src={record.personaImage}
                      alt={`${record.personaName} Persona`}
                    />
                  </div>
                  <dl className="detail-structured-list">
                    <div>
                      <dt>Instruction</dt>
                      <dd>{record.instruction}</dd>
                    </div>
                    <div>
                      <dt>Output frame</dt>
                      <dd>
                        {record.outputLabel} · {record.dimensions}
                      </dd>
                    </div>
                  </dl>
                </div>
              ) : null}

              {activeStep === "plan" ? (
                <div>
                  <p className="detail-overline">Simulated text-step output</p>
                  <h2>Scene plan</h2>
                  <p className="detail-lede">
                    This bundled plan previews what the selected text model
                    could produce. No request was sent.
                  </p>
                  <dl className="detail-structured-list">
                    <div>
                      <dt>Scene</dt>
                      <dd>{record.scenePlan.scene}</dd>
                    </div>
                    <div>
                      <dt>Persona placement</dt>
                      <dd>{record.scenePlan.personaPlacement}</dd>
                    </div>
                    <div>
                      <dt>Interaction</dt>
                      <dd>{record.scenePlan.interaction}</dd>
                    </div>
                    <div>
                      <dt>Composition</dt>
                      <dd>{record.scenePlan.composition}</dd>
                    </div>
                    <div>
                      <dt>Lighting</dt>
                      <dd>{record.scenePlan.lighting}</dd>
                    </div>
                    <div>
                      <dt>Output frame</dt>
                      <dd>
                        {record.outputLabel} · {record.dimensions}
                      </dd>
                    </div>
                  </dl>
                  <PromptBlock
                    prompt={record.imagePrompt}
                    copied={copied === "prompt"}
                    onCopy={() => copyText(record.imagePrompt, "prompt")}
                  />
                </div>
              ) : null}

              {activeStep === "request" ? (
                <div>
                  <p className="detail-overline">Simulated image request</p>
                  <h2>Preview image prompt</h2>
                  <p className="detail-lede">
                    The preview compiles the scene plan and inputs but does not
                    send them to {record.imageModel}.
                  </p>
                  <PromptBlock
                    prompt={record.imagePrompt}
                    copied={copied === "prompt"}
                    onCopy={() => copyText(record.imagePrompt, "prompt")}
                  />
                  <dl className="detail-structured-list detail-request-meta">
                    <div>
                      <dt>Selected demo model</dt>
                      <dd>{record.imageModel} · not called</dd>
                    </div>
                    <div>
                      <dt>Frame</dt>
                      <dd>
                        {record.outputLabel} · {record.dimensions}
                      </dd>
                    </div>
                  </dl>
                </div>
              ) : null}

              {activeStep === "output" ? (
                <div className="generation-output-panel">
                  <p className="detail-overline">Bundled preview output</p>
                  <h2>Simulated moment</h2>
                  <img src={record.resultPhoto} alt="Simulated result" />
                  <dl className="detail-structured-list">
                    <div>
                      <dt>Output</dt>
                      <dd>{record.dimensions}</dd>
                    </div>
                    <div>
                      <dt>Created</dt>
                      <dd>{record.created}</dd>
                    </div>
                  </dl>
                </div>
              ) : null}
            </section>
          </div>

          <footer className="generation-details-footer">
            <p>
              Simulated structured record — no provider call or private model
              reasoning.
            </p>
            <div>
              <button
                type="button"
                onClick={() => copyText(detailsText, "details")}
              >
                <IconCopy size={18} stroke={1.7} />
                {copied === "details" ? "Copied" : "Copy details"}
              </button>
              <Dialog.Close asChild>
                <button className="is-primary" type="button">
                  Done
                </button>
              </Dialog.Close>
            </div>
          </footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

interface PromptBlockProps {
  prompt: string;
  copied: boolean;
  onCopy: () => void;
}

function PromptBlock({ prompt, copied, onCopy }: PromptBlockProps) {
  return (
    <section className="detail-prompt-block">
      <header>
        <h3>Preview image prompt</h3>
        <button type="button" onClick={onCopy}>
          <IconCopy size={16} stroke={1.7} />
          {copied ? "Copied" : "Copy"}
        </button>
      </header>
      <p>{prompt}</p>
    </section>
  );
}
