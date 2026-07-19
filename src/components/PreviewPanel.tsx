import type { TablerIcon } from "@tabler/icons-react";
import {
  IconArrowRight,
  IconBulb,
  IconPhoto,
  IconSparkles,
  IconX,
} from "@tabler/icons-react";
import type { GenerationStatus, OutputSizeId } from "../types";

interface PreviewStep {
  id: string;
  label: string;
  icon: TablerIcon;
}

const previewSteps: readonly PreviewStep[] = [
  { id: "input", label: "Life + Persona", icon: IconPhoto },
  { id: "plan", label: "Plan moment", icon: IconBulb },
  { id: "generate", label: "Generate image", icon: IconSparkles },
  { id: "result", label: "Result", icon: IconPhoto },
];

interface PreviewPanelProps {
  lifePhoto: string;
  resultPhoto: string;
  generationStatus: GenerationStatus;
  generationAvailable: boolean;
  outputSize: OutputSizeId;
  showQuickStart: boolean;
  onDismissQuickStart: () => void;
  onOpenWorkflow: () => void;
}

export function PreviewPanel({
  lifePhoto,
  resultPhoto,
  generationStatus,
  generationAvailable,
  outputSize,
  showQuickStart,
  onDismissQuickStart,
  onOpenWorkflow,
}: PreviewPanelProps) {
  const shownPhoto = generationStatus === "complete" ? resultPhoto : lifePhoto;
  const currentStepIndex =
    generationStatus === "idle" ? 0 : generationStatus === "generating" ? 2 : 3;

  return (
    <section className="preview-panel" aria-label="Moment preview area">
      {showQuickStart && generationStatus === "idle" ? (
        <aside className="quick-start-guide" aria-label="Quick start">
          <div className="quick-start-header">
            <div>
              <span>Quick start</span>
              <strong>Create a moment</strong>
            </div>
            <button
              type="button"
              aria-label="Dismiss quick start"
              onClick={onDismissQuickStart}
            >
              <IconX size={16} stroke={1.8} />
            </button>
          </div>
          <ol>
            <li>
              <span aria-hidden="true">1</span>
              <p>
                <strong>Choose the scene</strong>
                <small>Life photo is the original moment.</small>
              </p>
            </li>
            <li>
              <span aria-hidden="true">2</span>
              <p>
                <strong>Pick who joins</strong>
                <small>Select or upload a Persona.</small>
              </p>
            </li>
            <li>
              <span aria-hidden="true">3</span>
              <p>
                <strong>Describe &amp; generate</strong>
                <small>The instruction is optional.</small>
              </p>
            </li>
          </ol>
        </aside>
      ) : null}

      <div className="preview-stage-slot">
        <section
          className={`preview-stage preview-stage-${outputSize} preview-${generationStatus}`}
          aria-label="Moment preview"
        >
          <div
            className={`preview-image-wrap preview-ratio-${outputSize}`}
            data-output-size={outputSize}
          >
            <img
              src={shownPhoto}
              alt={
                generationStatus === "complete"
                  ? "Generated moment with the selected persona"
                  : "Source life moment awaiting generation"
              }
            />
            {generationStatus !== "complete" ? (
              <div className="preview-message" role="status">
                {generationStatus === "generating" ? (
                  <>
                    <IconSparkles size={30} stroke={1.5} />
                    <p>Your moment is developing…</p>
                    <span>Planning the scene and placing your persona.</span>
                  </>
                ) : generationAvailable ? (
                  <>
                    <p>Your moment will develop here.</p>
                    <span>
                      Choose a Life photo for the scene, pick a Persona, then
                      Generate.
                    </span>
                  </>
                ) : (
                  <>
                    <p>This preview setup is not bundled.</p>
                    <span>
                      Try Fox in landscape or square, Sheep in portrait, or
                      Robot in square.
                    </span>
                  </>
                )}
              </div>
            ) : null}
            {generationStatus === "complete" ? (
              <div className="result-badge" role="status">
                <IconSparkles size={18} stroke={1.7} />
                Moment ready
              </div>
            ) : null}
          </div>
        </section>
      </div>

      <ol className="preview-workflow" aria-label="Generation workflow">
        {previewSteps.map((step, index) => {
          const StepIcon = step.icon;
          const isCurrent = index === currentStepIndex;
          const isComplete = index < currentStepIndex;
          const isActive = isCurrent || isComplete;

          return (
            <li
              className="preview-step-fragment"
              key={step.id}
              aria-current={isCurrent ? "step" : undefined}
            >
              <div className={`preview-step ${isActive ? "is-active" : ""}`}>
                <div className="preview-step-icon">
                  <StepIcon size={29} stroke={1.45} />
                </div>
                <span>{step.label}</span>
                <span className="visually-hidden">
                  {isCurrent
                    ? "Current step"
                    : isComplete
                      ? "Completed"
                      : "Upcoming"}
                </span>
              </div>
              {index < previewSteps.length - 1 ? (
                <IconArrowRight
                  className="preview-arrow"
                  size={54}
                  stroke={1.1}
                  aria-hidden="true"
                />
              ) : null}
            </li>
          );
        })}
      </ol>

      <div className="preview-footer">
        <p>VibeMoment handles this workflow for you.</p>
        <button type="button" onClick={onOpenWorkflow}>
          View workflow
        </button>
      </div>
    </section>
  );
}
