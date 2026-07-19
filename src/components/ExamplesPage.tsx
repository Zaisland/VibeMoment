import { IconArrowRight, IconPlus } from "@tabler/icons-react";
import type { ExampleRecipe, GenerationRecord } from "../types";

interface ExamplesPageProps {
  recipes: readonly ExampleRecipe[];
  onCreateFromScratch: () => void;
  onUseSetup: (recipe: ExampleRecipe) => void;
  onViewDetails: (record: GenerationRecord) => void;
}

export function ExamplesPage({
  recipes,
  onCreateFromScratch,
  onUseSetup,
  onViewDetails,
}: ExamplesPageProps) {
  return (
    <main className="examples-page">
      <header className="examples-heading">
        <div>
          <p className="page-kicker">Examples</p>
          <h1>Moments you can make your own.</h1>
          <p>Any setup can be loaded, edited, and made your own.</p>
        </div>
        <button type="button" onClick={onCreateFromScratch}>
          Create from scratch
          <IconArrowRight size={20} stroke={1.6} />
        </button>
      </header>

      <section className="example-recipes" aria-label="Curated examples">
        <div className="example-columns" aria-hidden="true">
          <span>Life photo</span>
          <span />
          <span>Persona</span>
          <span />
          <span>Result</span>
          <span>Instruction</span>
          <span>Actions</span>
        </div>

        {recipes.map((recipe, index) => {
          const { record } = recipe;
          return (
            <article
              className={`example-row ${index === 0 ? "is-featured" : ""}`}
              key={recipe.id}
            >
              <img
                className="example-life-photo"
                src={record.lifePhoto}
                alt="Original scene input"
              />
              <IconPlus
                className="example-operator"
                size={26}
                stroke={1.6}
                aria-hidden="true"
              />
              <img
                className="example-persona"
                src={record.personaImage}
                alt={`${record.personaName} Persona`}
              />
              <IconArrowRight
                className="example-operator"
                size={31}
                stroke={1.5}
                aria-hidden="true"
              />
              <div
                className={`example-result example-result-${record.outputSize}`}
              >
                <img
                  src={record.resultPhoto}
                  alt={`Generated moment with ${record.personaName}`}
                />
              </div>
              <p className="example-instruction">{record.instruction}</p>
              <div className="example-actions">
                <button type="button" onClick={() => onUseSetup(recipe)}>
                  Use this setup
                  <IconArrowRight size={18} stroke={1.6} />
                </button>
                <button type="button" onClick={() => onViewDetails(record)}>
                  Generation details
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
