import { useStore } from "@nanostores/preact";
import {
  filteredProjects,
  projectsIndex,
  jobsIndex,
  projectsTimer,
  jobsTimer,
  projectsPaused,
  jobsPaused,
  filteredJobs,
  cooldown,
  next,
} from "../../store";
import { useEffect, useRef, useState } from "preact/compat";
import type { Job } from "../../jobs";
import { prefersReducedMotion } from "../../motion";

interface Props {
  section: string;
  // Variantes de cada imagen, indexadas por su src original
  srcSets?: Record<string, string>;
  sizes?: string;
}

export default function Carousel({ section, srcSets, sizes }: Props) {
  const items = useStore(
    section === "projects" ? filteredProjects : filteredJobs
  );
  const index = useStore(section === "projects" ? projectsIndex : jobsIndex);
  const timer = useStore(section === "projects" ? projectsTimer : jobsTimer);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => setHydrated(true), []);

  // La isla se hidrata al ser visible: hasta entonces todas las imágenes son
  // lazy; después se adelantan la actual y sus vecinas para que no haya huecos.
  const isNear = (i: number) => {
    const distance = Math.abs(i - index);
    return Math.min(distance, items.length - distance) <= 1;
  };

  useEffect(() => {
    const element = carouselRef.current;
    if (!element || (section != "projects" && section != "jobs")) return;
    if (prefersReducedMotion()) return;

    const timerStore = section === "projects" ? projectsTimer : jobsTimer;
    const pausedStore = section === "projects" ? projectsPaused : jobsPaused;

    // El cursor encima y el botón de pausa son independientes: al retirar el
    // cursor no se reanuda un carrusel pausado con el botón
    let hovered = false;
    const handleEnter = () => (hovered = true);
    const handleLeave = () => (hovered = false);
    element.addEventListener("mouseenter", handleEnter);
    element.addEventListener("mouseleave", handleLeave);

    const interval = setInterval(() => {
      if (!hovered && !pausedStore.get()) timerStore.set(timerStore.get() + 1);
    }, 1000);

    return () => {
      clearInterval(interval);
      element.removeEventListener("mouseenter", handleEnter);
      element.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  useEffect(() => {
    if (timer >= cooldown) next(section);
  }, [timer]);

  useEffect(() => {
    if (!carouselRef.current) return;
    carouselRef.current.style.transform = `translateX(-${index * 100}%)`;
  }, [index]);

  return (
    <div className="w-full h-full overflow-hidden">
      <div
        ref={carouselRef}
        className="w-full h-full transition-transform duration-1000 motion-reduce:transition-none"
      >
        {items.map((item, i) => (
          <img
            key={item.name + "_carousel_image_" + i}
            // sizes y srcSet van antes que src para no descargar dos veces
            sizes={srcSets ? sizes : undefined}
            srcSet={srcSets?.[item.image.src]}
            src={
              section === "jobs-bg"
                ? (item as Job).background.src
                : item.image.src
            }
            alt={section === "jobs-bg" ? "" : item.name}
            loading={hydrated && isNear(i) ? "eager" : "lazy"}
            decoding="async"
            className={`w-full h-full absolute top-0 left-0 object-cover${
              section == "jobs-bg" ? " blur-sm" : ""
            }`}
            style={{ transform: `translateX(${i * 100}%)` }}
          />
        ))}
      </div>
    </div>
  );
}
