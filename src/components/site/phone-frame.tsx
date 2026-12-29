import type { Screenshot } from "@/config/assets";
import { ScreenshotImage } from "@/components/site/screenshot-image";

export function PhoneFrame({
  screenshot,
  priority = false,
  sizes,
  className = "",
}: {
  screenshot: Screenshot;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={`relative mx-auto w-full max-w-[270px] ${className}`}>
      <div className="relative aspect-[9/19.2] rounded-[2.3rem] border-[7px] border-slate-900 bg-slate-900 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.5)] dark:border-slate-700">
        <div className="relative h-full w-full overflow-hidden rounded-[1.8rem] bg-surface">
          <ScreenshotImage
            src={screenshot.src}
            alt={screenshot.alt}
            caption={screenshot.caption}
            sizes={sizes}
            priority={priority}
          />
        </div>
        <div
          aria-hidden
          className="absolute left-1/2 top-2.5 h-1.5 w-14 -translate-x-1/2 rounded-full bg-slate-900/70 dark:bg-black/60"
        />
      </div>
    </div>
  );
}
