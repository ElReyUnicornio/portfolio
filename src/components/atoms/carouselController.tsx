import {
  next,
  prev,
  setIndex,
  filteredProjects,
  filteredJobs,
  projectsIndex,
  jobsIndex,
  projectsPaused,
  jobsPaused,
} from "../../store";
import { useStore } from "@nanostores/preact";
import Chevron from "../icons/chevron";
import { useTranslations } from "../../i18n/utils";

interface Props {
  forSection: "projects" | "jobs";
  lang?: string;
}

export default function CarouselController(props: Props) {
  const t = useTranslations((props.lang ?? "es") as any);
  const items = useStore(
    props.forSection === "projects" ? filteredProjects : filteredJobs
  );
  const index = useStore(
    props.forSection === "projects" ? projectsIndex : jobsIndex
  );
  const pausedStore =
    props.forSection === "projects" ? projectsPaused : jobsPaused;
  const paused = useStore(pausedStore);
  const sectionName = t(
    props.forSection === "projects" ? "nav.projects" : "nav.jobs"
  );

  return (
    <div className="w-full flex justify-between items-center gap-2">
      <button
        type="button"
        aria-label={t("ui.prev")}
        className="w-9 h-9 shrink-0 rounded-full flex items-center justify-center bg-white/75 relative z-10"
        onClick={() => prev(props.forSection)}
      >
        <Chevron rotation={90} className="w-6 h-6 text-bg" />
      </button>
      <div className="flex items-center gap-2 sm:gap-4">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`${t("ui.goTo")} ${_.name}`}
            aria-current={i == index ? "true" : undefined}
            className="w-4 h-4 rounded-sm -skew-x-12"
            onClick={() => setIndex(props.forSection, i)}
            style={{
              backgroundColor:
                i == index ? _.startColor : "rgba(255, 255, 255, 0.75)",
            }}
          ></button>
        ))}
        {/* Con reducción de movimiento nada avanza solo: el botón sobra.
            Sin aria-pressed porque el nombre ya cambia con el estado */}
        <button
          type="button"
          aria-label={`${t(paused ? "ui.play" : "ui.pause")}: ${sectionName}`}
          className="ml-1 w-7 h-7 shrink-0 rounded-full flex items-center justify-center bg-white/75 relative z-10 motion-reduce:hidden"
          onClick={() => pausedStore.set(!paused)}
        >
          <svg
            className="w-4 h-4 text-bg"
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d={paused ? "M8 5v14l11-7L8 5Z" : "M7 5h3v14H7V5Zm7 0h3v14h-3V5Z"} />
          </svg>
        </button>
      </div>
      <button
        type="button"
        aria-label={t("ui.next")}
        className="w-9 h-9 shrink-0 rounded-full flex items-center justify-center bg-white/75 relative z-10"
        onClick={() => next(props.forSection)}
      >
        <Chevron rotation={-90} className="w-6 h-6 text-bg" />
      </button>
    </div>
  );
}
