import { ArrowRight } from "lucide-react";
import { announcement } from "@/content/home";
import { NewBadge } from "@/components/ui/Badges";

export function AnnouncementBar() {
  return (
    <div className="border-b border-ink/5 bg-cream text-ink">
      <a
        href={announcement.href}
        className="group mx-auto flex max-w-[1200px] items-center justify-center gap-2 px-5 py-2 text-center text-[13px] font-medium md:text-sm"
      >
        <span className="hidden sm:inline-flex">
          <NewBadge />
        </span>
        <span className="group-hover:underline">{announcement.text.replace(/^New:\s*/, "")}</span>
        <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </a>
    </div>
  );
}
