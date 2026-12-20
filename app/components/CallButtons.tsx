import { SITE } from "../lib/site";
import { PhoneIcon, MessageIcon } from "./Icons";

const button =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-[15px] font-semibold transition-colors";

/** Call and text buttons. `onDark` switches the second button for dark bands. */
export default function CallButtons({ onDark = false }: { onDark?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a href={SITE.phoneHref} className={`${button} bg-sky text-night hover:bg-[#6cc9ff]`}>
        <PhoneIcon />
        Call {SITE.phone}
      </a>
      <a
        href={SITE.smsHref}
        className={`${button} border ${
          onDark
            ? "border-night-line text-on-night hover:border-on-night-muted"
            : "border-line bg-surface text-ink hover:border-muted"
        }`}
      >
        <MessageIcon />
        Text us
      </a>
    </div>
  );
}
