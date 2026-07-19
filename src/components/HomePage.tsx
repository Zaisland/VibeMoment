import {
  IconArrowDown,
  IconArrowRight,
  IconPhoto,
  IconSparkles,
  IconUser,
} from "@tabler/icons-react";

interface HomePageProps {
  onCreate: () => void;
  onBrowseExamples: () => void;
}

const benefits = [
  {
    title: "Keep the scene",
    description: "Your Life photo stays exactly as you captured it.",
    icon: IconPhoto,
  },
  {
    title: "Choose who joins",
    description: "Pick a Persona that fits your moment.",
    icon: IconUser,
  },
  {
    title: "Generate naturally",
    description: "AI blends them together with realistic detail.",
    icon: IconSparkles,
  },
] as const;

export function HomePage({ onCreate, onBrowseExamples }: HomePageProps) {
  return (
    <main className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-copy">
          <p className="page-kicker">VibeMoment</p>
          <h1 id="home-title">
            Two ingredients.
            <br />
            One new moment.
          </h1>
          <p className="home-intro">
            Choose a Life photo and a Persona, then generate a moment they
            share.
          </p>
          <div className="home-actions">
            <button
              className="page-primary-action"
              type="button"
              onClick={onCreate}
            >
              Create your moment
              <IconArrowRight size={20} stroke={1.7} />
            </button>
            <button
              className="page-secondary-action"
              type="button"
              onClick={onBrowseExamples}
            >
              Browse examples
            </button>
          </div>
        </div>

        <section className="moment-equation" aria-label="How VibeMoment works">
          <figure className="equation-asset equation-life">
            <figcaption>Life photo</figcaption>
            <img
              src="/assets/life-photo.webp"
              alt="Woman browsing records in a record store"
            />
          </figure>
          <span className="equation-symbol" aria-hidden="true">
            +
          </span>
          <figure className="equation-asset equation-persona">
            <figcaption>Persona</figcaption>
            <img src="/assets/persona-fox.webp" alt="Fox Persona" />
          </figure>
          <IconArrowRight
            className="equation-arrow"
            size={42}
            stroke={1.4}
            aria-hidden="true"
          />
          <figure className="equation-asset equation-result">
            <figcaption>New moment</figcaption>
            <img
              src="/assets/result-with-fox-landscape.webp"
              alt="Woman and fox sharing a moment in the record store"
            />
          </figure>
        </section>
      </section>

      <section className="home-benefits" aria-label="VibeMoment benefits">
        {benefits.map(({ title, description, icon: BenefitIcon }) => (
          <article key={title}>
            <BenefitIcon size={34} stroke={1.55} aria-hidden="true" />
            <div>
              <h2>{title}</h2>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </section>

      <button
        className="home-examples-cue"
        type="button"
        onClick={onBrowseExamples}
      >
        See examples
        <IconArrowDown size={22} stroke={1.6} />
      </button>
    </main>
  );
}
