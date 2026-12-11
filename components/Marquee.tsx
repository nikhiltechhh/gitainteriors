import { marqueeWords } from "@/lib/data";

/** Slim, slow-moving band of services under the hero. */
export default function Marquee() {
  const row = [...marqueeWords, ...marqueeWords];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((w, i) => (
          <span key={i} className="marquee__item">
            {w}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}
