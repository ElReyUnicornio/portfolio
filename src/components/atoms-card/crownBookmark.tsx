import XpBar from "./xpBar";
import crown from "../../assets/ERUcrown.png";
import Bookmark from "../atoms/bookmark";
import { useTranslations } from "../../i18n/utils";

export default function CrownBookmark({ lang = "es" }: { lang?: string }) {
  const t = useTranslations(lang as any);
  return (
    <div className="flex flex-col items-center relative mr-[4px]">
      <a
        href="https://www.instagram.com/srreyunicornio/"
        target="_blank"
        className="hover:scale-125 hover:bg-glow transition-transform duration-100"
      >
        <img src={crown.src} alt="Instagram" className="w-6 md:w-16" />
      </a>
      <XpBar value={2.5} max={3} legend={t("hero.exp")} />
      <Bookmark
        from="#18E98E"
        to="#550F9F"
        id="crown"
        className="absolute -z-10 -top-[58px] md:-top-10 left-1/2 -translate-x-1/2 scale-[0.55] md:scale-100"
      />
    </div>
  );
}
