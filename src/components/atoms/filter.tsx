import { useEffect, useRef, useState, type FormEvent } from "preact/compat";
import { categories, technologies, languages } from "../../constants";
import { filter } from "../../store";
import { useTranslations } from "../../i18n/utils";

interface FilterProps {
  section: "projects" | "jobs";
  lang?: string;
}

export default function Filter({ section, lang = "es" }: FilterProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [noResults, setNoResults] = useState(false);
  const t = useTranslations(lang as any);
  const titleId = `filter-title-${section}`;

  // closedby="any" cierra al pulsar fuera; esto cubre los navegadores sin soporte
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    let pressedOutside = false;
    const handleDown = (e: PointerEvent) => (pressedOutside = isOutside(e));
    const handleUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };

    dialog.addEventListener("pointerdown", handleDown);
    dialog.addEventListener("pointerup", handleUp);
    return () => {
      dialog.removeEventListener("pointerdown", handleDown);
      dialog.removeEventListener("pointerup", handleUp);
    };
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const applied = filter(section, {
      category: data.get("category") as string,
      technologies: data.getAll("technologies") as string[],
      languages: data.get("language") as string,
    });
    setNoResults(!applied);
    if (applied) dialogRef.current?.close();
  };

  return (
    <div>
      <button
        type="button"
        aria-label={t("filter.title")}
        aria-haspopup="dialog"
        className="p-2 border-border border-4 bg-bg rounded-full absolute md:top-8 md:right-28 top-6 right-[7%]"
        onClick={() => dialogRef.current?.showModal()}
      >
        <svg
          className="w-6 h-6 text-white/75"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M5.05 3C3.291 3 2.352 5.024 3.51 6.317l5.422 6.059v4.874c0 .472.227.917.613 1.2l3.069 2.25c1.01.742 2.454.036 2.454-1.2v-7.124l5.422-6.059C21.647 5.024 20.708 3 18.95 3H5.05Z"></path>
        </svg>
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        {...{ closedby: "any" }}
        onClose={() => setNoResults(false)}
        className="filter-dialog m-auto w-10/12 max-w-xl rounded-lg bg-gradient-to-br from-gradient-vex-green to-gradient-vex-purple p-1 text-white backdrop:bg-black/50"
      >
        <form
          className="flex flex-col items-center bg-bg rounded-md py-2 px-4 w-full"
          onSubmit={handleSubmit}
        >
          <div className="flex justify-between w-full mb-8">
            <h1 id={titleId} className="font-bold">
              {t("filter.title")}
            </h1>
            <button
              type="button"
              aria-label={t("filter.close")}
              onClick={() => dialogRef.current?.close()}
            >
              <svg
                className="w-6 h-6 text-white/75"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18 17.94 6M18 18 6.06 6"
                ></path>
              </svg>
            </button>
          </div>
          <div className="w-full mb-4 flex justify-between items-center gap-20">
            <label htmlFor={`category-${section}`} className="font-medium">
              {t("filter.category")}
            </label>
            <select
              name="category"
              id={`category-${section}`}
              {...{ autofocus: true }}
              className="w-full rounded-md border-border border-2 p-1 bg-bg"
            >
              <option value="">{t("filter.all")}</option>
              {categories.map((cat) => (
                <option key={cat + "_" + section} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <fieldset className="w-full">
            <legend className="font-medium w-full mb-2">
              {t("filter.technologies")}
            </legend>
            <div className="flex flex-wrap gap-4 md:gap-8 mb-4">
              {technologies.map((tech) => (
                <div className="flex items-center" key={tech + "_" + section}>
                  <input
                    type="checkbox"
                    name="technologies"
                    id={tech + "_" + section}
                    value={tech}
                    className="mr-1 bg-bg accent-gradient-vex-green w-4 h-4"
                  />
                  <label htmlFor={tech + "_" + section}>{tech}</label>
                </div>
              ))}
            </div>
          </fieldset>
          <div className="w-full mb-2 flex justify-between items-center gap-20">
            <label htmlFor={`language-${section}`} className="font-medium">
              {t("filter.language")}
            </label>
            <select
              name="language"
              id={`language-${section}`}
              className="w-full rounded-md border-border border-2 p-1 bg-bg"
            >
              <option value="">{t("filter.all")}</option>
              {languages.map((l) => (
                <option key={l + "_" + section} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>
          <p role="status" className="w-full text-center font-medium mt-4">
            {noResults ? t("filter.empty") : ""}
          </p>
          <button
            className="bg-white text-black p-2 rounded-md w-full mt-4 mb-1 font-bold"
            type="submit"
          >
            {t("filter.button")}
          </button>
        </form>
      </dialog>
    </div>
  );
}
