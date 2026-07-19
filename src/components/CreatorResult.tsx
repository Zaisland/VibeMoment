import { useState } from "react";
import type { TablerIcon } from "@tabler/icons-react";
import {
  IconArrowRight,
  IconBookmark,
  IconBookmarkFilled,
  IconBulb,
  IconCheck,
  IconDownload,
  IconEye,
  IconPhoto,
  IconSparkles,
} from "@tabler/icons-react";
import type { GenerationRecord } from "../types";

interface CreatorResultProps {
  record: GenerationRecord;
  onOpenDetails: () => void;
  onGenerateAgain: () => void;
}

interface ResultStep {
  label: string;
  icon: TablerIcon;
}

const resultSteps: readonly ResultStep[] = [
  { label: "Life + Persona", icon: IconPhoto },
  { label: "Plan moment", icon: IconBulb },
  { label: "Generate image", icon: IconSparkles },
  { label: "Result", icon: IconPhoto },
];

export function ResultStage({ record }: { record: GenerationRecord }) {
  return (
    <section className="result-stage" aria-label="Generated moment result">
      <p className="result-ready-label">
        <span aria-hidden="true" />
        Simulated moment ready
      </p>
      <div className={`result-photo-mat result-photo-${record.outputSize}`}>
        <img src={record.resultPhoto} alt="Simulated VibeMoment result" />
      </div>
      <ol
        className="result-workflow"
        aria-label="Completed generation workflow"
      >
        {resultSteps.map((step, index) => {
          const StepIcon = step.icon;
          return (
            <li key={step.label}>
              <div className="result-workflow-icon">
                <StepIcon size={26} stroke={1.45} />
                <span aria-hidden="true">
                  <IconCheck size={12} stroke={2.3} />
                </span>
              </div>
              <strong>{step.label}</strong>
              <small>Done</small>
              {index < resultSteps.length - 1 ? (
                <IconArrowRight
                  className="result-workflow-arrow"
                  size={35}
                  stroke={1.25}
                  aria-hidden="true"
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function MomentLedger({
  record,
  onOpenDetails,
  onGenerateAgain,
}: CreatorResultProps) {
  const [isSaved, setIsSaved] = useState(false);

  return (
    <aside className="moment-ledger" aria-label="Moment ledger">
      <p className="ledger-title">Moment ledger</p>
      <span className="ledger-status">
        <IconCheck size={18} stroke={2} />
        Simulated result
      </span>

      <section className="ledger-receipt" aria-label="Moment receipt">
        <figure>
          <figcaption>Life photo</figcaption>
          <img src={record.lifePhoto} alt="" />
        </figure>
        <span aria-hidden="true">+</span>
        <figure>
          <figcaption>Persona</figcaption>
          <img src={record.personaImage} alt="" />
        </figure>
        <IconArrowRight size={25} stroke={1.5} aria-hidden="true" />
        <figure>
          <figcaption>Result</figcaption>
          <img src={record.resultPhoto} alt="" />
        </figure>
      </section>

      <dl className="ledger-details">
        <div>
          <dt>Output</dt>
          <dd>{record.dimensions}</dd>
        </div>
        <div>
          <dt>Persona</dt>
          <dd>{record.personaName}</dd>
        </div>
        <div>
          <dt>Instruction</dt>
          <dd>{record.instruction}</dd>
        </div>
        <div>
          <dt>Selected model</dt>
          <dd>{record.imageModel} · not called</dd>
        </div>
        <div>
          <dt>Created</dt>
          <dd>{record.created}</dd>
        </div>
      </dl>

      <div className="ledger-actions">
        <a className="ledger-primary" href={record.resultPhoto} download>
          <IconDownload size={20} stroke={1.7} />
          Download result
        </a>
        <button type="button" onClick={() => setIsSaved((value) => !value)}>
          {isSaved ? (
            <IconBookmarkFilled size={20} stroke={1.6} />
          ) : (
            <IconBookmark size={20} stroke={1.6} />
          )}
          {isSaved ? "Saved as example" : "Save as example"}
        </button>
        <button type="button" onClick={onOpenDetails}>
          <IconEye size={21} stroke={1.7} />
          Generation details
        </button>
        <button type="button" onClick={onGenerateAgain}>
          <IconSparkles size={20} stroke={1.6} />
          Generate again
        </button>
      </div>
    </aside>
  );
}
