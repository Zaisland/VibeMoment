import {
  IconBook2,
  IconBrandGithub,
  IconSettings,
  IconSitemap,
} from "@tabler/icons-react";
import type { AppView } from "../types";

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenWorkflow: () => void;
  onOpenModels: () => void;
}

export function Header({
  activeView,
  onNavigate,
  onOpenWorkflow,
  onOpenModels,
}: HeaderProps) {
  const githubUrl =
    import.meta.env.VITE_GITHUB_URL?.trim() ||
    "https://github.com/Zaisland/VibeMoment";

  return (
    <header className="app-header">
      <div className="brand-lockup">
        <button
          className="wordmark"
          type="button"
          aria-label="VibeMoment home"
          onClick={() => onNavigate("home")}
        >
          <span>Vibe</span>
          <span>Moment</span>
        </button>
        <span className="preview-badge">UI Preview</span>
      </div>

      <nav className="top-nav" aria-label="Primary navigation">
        <button
          className={activeView === "examples" ? "is-active" : ""}
          type="button"
          aria-current={activeView === "examples" ? "page" : undefined}
          onClick={() => onNavigate("examples")}
        >
          <IconBook2 size={26} stroke={1.7} />
          <span>Examples</span>
        </button>
        <button type="button" onClick={onOpenWorkflow}>
          <IconSitemap size={26} stroke={1.7} />
          <span>Workflow</span>
        </button>
        <button type="button" onClick={onOpenModels}>
          <IconSettings size={27} stroke={1.7} />
          <span>Settings</span>
        </button>
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Open VibeMoment on GitHub"
        >
          <IconBrandGithub size={27} stroke={1.8} />
          <span>GitHub</span>
        </a>
      </nav>
    </header>
  );
}
