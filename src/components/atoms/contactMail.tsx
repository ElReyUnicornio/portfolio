import { useEffect, useState } from "preact/compat";
import Tooltip from "./tooltip";
import { useTranslations } from "../../i18n/utils";

const email = "alejandro.asc415@gmail.com";

export default function ContactMail({ lang = "es" }: { lang?: string }) {
  const t = useTranslations(lang as any);
  const [status, setStatus] = useState<"copied" | "failed" | null>(null);

  //tooltip controls
  useEffect(() => {
    if (!status) return;

    const timer = setTimeout(() => setStatus(null), 2000);

    return () => clearTimeout(timer);
  }, [status]);

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="relative">
      <button
        type="button"
        className="block min-h-6 text-xs md:text-sm text-white font-medium md:font-bold py-0 md:py-1 rounded-full cursor-pointer"
        onClick={copyToClipboard}
      >
        {email}
      </button>
      {/* La región existe siempre para que el mensaje se anuncie */}
      <div role="status">
        <Tooltip hidden={!status} showOnHover={false}>
          {status === "failed" ? t("ui.copyFailed") : t("ui.copied")}
        </Tooltip>
      </div>
    </div>
  );
}
