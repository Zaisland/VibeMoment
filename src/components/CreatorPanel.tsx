import { useRef, type ChangeEventHandler } from "react";
import * as Select from "@radix-ui/react-select";
import * as Tooltip from "@radix-ui/react-tooltip";
import {
  IconArrowRight,
  IconArrowsShuffle,
  IconCheck,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconCloudUpload,
  IconPhotoEdit,
  IconSparkles,
} from "@tabler/icons-react";
import { outputSizes } from "../data";
import { IMAGE_UPLOAD_ACCEPT } from "../lib/fileValidation";
import type { GenerationStatus, OutputSizeId, Persona } from "../types";

interface ModelSelectProps {
  label: string;
  value: string;
  options: readonly string[];
  onValueChange: (value: string) => void;
}

function ModelSelect({
  label,
  value,
  options,
  onValueChange,
}: ModelSelectProps) {
  const labelId = `${label.toLowerCase().replace(/\s+/g, "-")}-label`;

  return (
    <div className="model-select-row">
      <span id={labelId}>{label}</span>
      <Select.Root value={value} onValueChange={onValueChange}>
        <Tooltip.Root>
          <Tooltip.Trigger asChild>
            <Select.Trigger
              className="model-select-trigger"
              aria-labelledby={labelId}
            >
              <Select.Value />
              <Select.Icon asChild>
                <IconChevronDown size={14} stroke={1.8} />
              </Select.Icon>
            </Select.Trigger>
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content
              className="model-select-tooltip"
              side="top"
              sideOffset={5}
            >
              {value}
              <Tooltip.Arrow className="model-select-tooltip-arrow" />
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>

        <Select.Portal>
          <Select.Content
            className="model-select-content"
            position="popper"
            sideOffset={4}
          >
            <Select.Viewport className="model-select-viewport">
              {options.map((option) => (
                <Select.Item
                  className="model-select-item"
                  key={option}
                  value={option}
                >
                  <Select.ItemText>{option}</Select.ItemText>
                  <Select.ItemIndicator className="model-select-indicator">
                    <IconCheck size={14} stroke={2} />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}

interface CreatorPanelProps {
  lifePhoto: string;
  personas: readonly Persona[];
  selectedPersona: string;
  instruction: string;
  outputSize: OutputSizeId;
  textModel: string;
  imageModel: string;
  textModelOptions: readonly string[];
  imageModelOptions: readonly string[];
  generationStatus: GenerationStatus;
  canGenerate: boolean;
  showQuickStart: boolean;
  lifePhotoUploadError: string;
  personaUploadError: string;
  onLifePhotoUpload: ChangeEventHandler<HTMLInputElement>;
  onPersonaUpload: ChangeEventHandler<HTMLInputElement>;
  onSelectPersona: (personaId: string) => void;
  onSurprise: () => void;
  onInstructionChange: (instruction: string) => void;
  onOutputSizeChange: (outputSize: OutputSizeId) => void;
  onTextModelChange: (model: string) => void;
  onImageModelChange: (model: string) => void;
  onOpenModels: () => void;
  onGenerate: () => void;
}

export function CreatorPanel({
  lifePhoto,
  personas,
  selectedPersona,
  instruction,
  outputSize,
  textModel,
  imageModel,
  textModelOptions,
  imageModelOptions,
  generationStatus,
  canGenerate,
  showQuickStart,
  lifePhotoUploadError,
  personaUploadError,
  onLifePhotoUpload,
  onPersonaUpload,
  onSelectPersona,
  onSurprise,
  onInstructionChange,
  onOutputSizeChange,
  onTextModelChange,
  onImageModelChange,
  onOpenModels,
  onGenerate,
}: CreatorPanelProps) {
  const lifeInputRef = useRef<HTMLInputElement>(null);
  const lifePhotoButtonRef = useRef<HTMLButtonElement>(null);
  const personaInputRef = useRef<HTMLInputElement>(null);
  const activeSize = outputSizes.find((size) => size.id === outputSize);

  const handleLifePhotoChange: ChangeEventHandler<HTMLInputElement> = (
    event,
  ) => {
    onLifePhotoUpload(event);
    lifePhotoButtonRef.current?.focus();
  };

  const moveSelection = (direction: -1 | 1) => {
    if (personas.length === 0) return;

    const selectedIndex = personas.findIndex(
      (persona) => persona.id === selectedPersona,
    );
    const currentIndex = selectedIndex === -1 ? 0 : selectedIndex;
    const nextIndex =
      (currentIndex + direction + personas.length) % personas.length;
    onSelectPersona(personas[nextIndex].id);
  };

  return (
    <aside className="creator-panel" aria-label="Moment inputs">
      <section className="control-section life-section">
        <p className="eyebrow step-eyebrow">
          <span className="step-number" aria-hidden="true">
            1
          </span>
          Life photo
          {showQuickStart && generationStatus === "idle" ? (
            <span className="creator-inline-guide">
              Scene + Persona → Generate
            </span>
          ) : null}
        </p>
        <button
          ref={lifePhotoButtonRef}
          className="life-photo-frame life-photo-button"
          type="button"
          aria-label="Replace life photo"
          aria-describedby={
            lifePhotoUploadError
              ? "life-photo-help life-photo-upload-error"
              : "life-photo-help"
          }
          aria-invalid={lifePhotoUploadError ? true : undefined}
          onClick={() => lifeInputRef.current?.click()}
        >
          <img src={lifePhoto} alt="" />
          <span className="life-photo-edit-hint" aria-hidden="true">
            <IconPhotoEdit size={18} stroke={1.8} />
            Change photo
          </span>
        </button>
        <span className="visually-hidden" id="life-photo-help">
          The life photo is the scene or original moment.
        </span>
        <input
          ref={lifeInputRef}
          hidden
          type="file"
          accept={IMAGE_UPLOAD_ACCEPT}
          onChange={handleLifePhotoChange}
        />
        {lifePhotoUploadError ? (
          <p className="upload-error" id="life-photo-upload-error" role="alert">
            {lifePhotoUploadError}
          </p>
        ) : null}
      </section>

      <section className="control-section persona-section">
        <p className="eyebrow step-eyebrow">
          <span className="step-number" aria-hidden="true">
            2
          </span>
          Persona
        </p>
        <div className="persona-picker">
          <button
            className="round-arrow persona-prev"
            type="button"
            aria-label="Previous persona"
            onClick={() => moveSelection(-1)}
          >
            <IconChevronLeft size={19} stroke={1.8} />
          </button>
          <div className="persona-grid">
            {personas.map((persona) => (
              <button
                className={`persona-card ${
                  persona.id === selectedPersona ? "is-selected" : ""
                }`}
                type="button"
                key={persona.id}
                aria-label={`Choose ${persona.name}`}
                aria-pressed={persona.id === selectedPersona}
                onClick={() => onSelectPersona(persona.id)}
              >
                <img src={persona.image} alt="" />
              </button>
            ))}
          </div>
          <button
            className="round-arrow persona-next"
            type="button"
            aria-label="Next persona"
            onClick={() => moveSelection(1)}
          >
            <IconChevronRight size={19} stroke={1.8} />
          </button>
        </div>

        <div className="two-button-row">
          <button
            className="secondary-button"
            type="button"
            onClick={onSurprise}
          >
            <IconArrowsShuffle size={19} stroke={1.7} />
            Surprise me
          </button>
          <input
            ref={personaInputRef}
            hidden
            type="file"
            accept={IMAGE_UPLOAD_ACCEPT}
            onChange={onPersonaUpload}
          />
          <button
            className="secondary-button"
            type="button"
            aria-describedby={
              personaUploadError ? "persona-upload-error" : undefined
            }
            aria-invalid={personaUploadError ? true : undefined}
            onClick={() => personaInputRef.current?.click()}
          >
            <IconCloudUpload size={19} stroke={1.7} />
            Upload persona
          </button>
        </div>
        {personaUploadError ? (
          <p className="upload-error" id="persona-upload-error" role="alert">
            {personaUploadError}
          </p>
        ) : null}
      </section>

      <section className="control-section">
        <label className="eyebrow step-eyebrow" htmlFor="instruction">
          <span className="step-number" aria-hidden="true">
            3
          </span>
          Edit instruction <span>· Optional</span>
        </label>
        <textarea
          id="instruction"
          className="instruction-input"
          rows={2}
          value={instruction}
          onChange={(event) => onInstructionChange(event.target.value)}
        />
      </section>

      <fieldset className="control-section size-fieldset">
        <legend className="eyebrow">Output size</legend>
        <div className="size-options">
          {outputSizes.map((size) => (
            <label
              className={`size-option ${
                size.id === outputSize ? "is-selected" : ""
              }`}
              key={size.id}
            >
              <input
                type="radio"
                name="outputSize"
                value={size.id}
                checked={size.id === outputSize}
                onChange={() => onOutputSizeChange(size.id)}
              />
              <span>{size.label}</span>
              <strong>{size.dimensions}</strong>
            </label>
          ))}
        </div>
        <small>Available sizes depend on your image model.</small>
      </fieldset>

      <section className="control-section model-section">
        <p className="eyebrow">Active models</p>
        <Tooltip.Provider delayDuration={450}>
          <ModelSelect
            label="Text model"
            value={textModel}
            options={textModelOptions}
            onValueChange={onTextModelChange}
          />
          <ModelSelect
            label="Image model"
            value={imageModel}
            options={imageModelOptions}
            onValueChange={onImageModelChange}
          />
        </Tooltip.Provider>
        <button className="manage-link" type="button" onClick={onOpenModels}>
          Manage models
          <IconArrowRight size={16} stroke={1.7} />
        </button>
      </section>

      <button
        className="generate-button"
        type="button"
        disabled={generationStatus === "generating" || !canGenerate}
        onClick={onGenerate}
      >
        <span className="generate-button-label">
          <strong>
            {!canGenerate
              ? "Preview unavailable"
              : generationStatus === "generating"
                ? "Developing moment…"
                : generationStatus === "complete"
                  ? "Generate again"
                  : `Generate · ${activeSize?.dimensions}`}
          </strong>
          <small>
            {canGenerate
              ? "Preview simulation · no AI request is sent"
              : "No bundled result for this Persona + frame"}
          </small>
        </span>
        <IconSparkles
          className={generationStatus === "generating" ? "spin-sparkle" : ""}
          size={23}
          stroke={1.6}
        />
      </button>
    </aside>
  );
}
