"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * 👇 Paste your links here.
 * - Best: direct .mp4 links  -> clean video plays inside the card (muted, looping)
 * - Instagram reel links also work, but the card shows a placeholder/poster
 *   (Instagram does not allow its video to play inside your cards). The reel
 *   plays when the person taps it.
 * Add a `poster` image (jpg/png) to make Instagram cards look good.
 */
const VIDEOS: { src: string; poster?: string }[] = [
  {
    src: "https://www.instagram.com/reel/DaHzPJkx_mZ/?bqrl=MTdmajE5cHJuYzFydQ==",
  },
  // { src: "/videos/reel2.mp4" },
  // { src: "/videos/reel3.mp4", poster: "/videos/reel3.jpg" },
];

const TITLE = "See What's Trending";

const isInstagram = (src: string) => /instagram\.com/.test(src);

const getEmbedUrl = (src: string) => {
  const m = src.match(/(?:reel|reels|p)\/([A-Za-z0-9_-]+)/);
  return m ? `https://www.instagram.com/reel/${m[1]}/embed` : src;
};

export default function Videos() {
  const rowRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [failed, setFailed] = useState<Record<number, boolean>>({});
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateArrows = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [updateArrows]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = rowRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((i) => (i! + 1) % VIDEOS.length);
      if (e.key === "ArrowLeft")
        setActive((i) => (i! - 1 + VIDEOS.length) % VIDEOS.length);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [active]);

  const current = active !== null ? VIDEOS[active] : null;

  return (
    <section className="trend">
      <h2 className="trend-title">{TITLE}</h2>

      <div className="trend-wrap">
        {canPrev && (
          <button
            className="arrow left"
            aria-label="Previous"
            onClick={() => scrollByCard(-1)}
          >
            ‹
          </button>
        )}

        <div className="trend-row" ref={rowRef} onScroll={updateArrows}>
          {VIDEOS.map((v, i) => {
            const showPlaceholder = isInstagram(v.src) || failed[i];
            return (
              <button
                key={i}
                className="card"
                aria-label={`Open video ${i + 1}`}
                onClick={() => setActive(i)}
              >
                {showPlaceholder ? (
                  <span
                    className="placeholder"
                    style={
                      v.poster
                        ? { backgroundImage: `url(${v.poster})` }
                        : undefined
                    }
                  />
                ) : (
                  <video
                    src={v.src}
                    poster={v.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="card-video"
                    onError={() => setFailed((f) => ({ ...f, [i]: true }))}
                  />
                )}
                {showPlaceholder && <span className="play">▶</span>}
                <span className="card-fade" />
              </button>
            );
          })}
        </div>

        {canNext && (
          <button
            className="arrow right"
            aria-label="Next"
            onClick={() => scrollByCard(1)}
          >
            ›
          </button>
        )}
      </div>

      {current && active !== null && (
        <div className="viewer" role="dialog" aria-modal="true">
          <button
            className="close"
            aria-label="Close"
            onClick={() => setActive(null)}
          >
            ✕
          </button>

          {VIDEOS.length > 1 && (
            <button
              className="v-arrow v-left"
              aria-label="Previous video"
              onClick={() =>
                setActive((active - 1 + VIDEOS.length) % VIDEOS.length)
              }
            >
              ‹
            </button>
          )}

          {isInstagram(current.src) ? (
            <div className="ig-box">
              <iframe
                key={active}
                src={getEmbedUrl(current.src)}
                title="reel"
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
                className="ig-frame"
              />
            </div>
          ) : (
            <video
              key={active}
              src={current.src}
              poster={current.poster}
              autoPlay
              controls
              loop
              playsInline
              className="viewer-video"
            />
          )}

          {VIDEOS.length > 1 && (
            <button
              className="v-arrow v-right"
              aria-label="Next video"
              onClick={() => setActive((active + 1) % VIDEOS.length)}
            >
              ›
            </button>
          )}
        </div>
      )}

      <style jsx>{`
        .trend {
          width: 100%;
          padding: 28px 0 32px;
          background: #fff;
          color: #111827;
        }
        .trend-title {
          text-align: center;
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 500;
          font-size: clamp(1.5rem, 4vw, 2.4rem);
          margin: 0 0 20px;
          letter-spacing: -0.01em;
        }
        .trend-wrap {
          position: relative;
          max-width: 920px;
          margin: 0 auto;
          padding: 0 52px;
        }
        .trend-row {
          display: flex;
          gap: 12px;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
          padding: 4px 0;
        }
        .trend-row::-webkit-scrollbar {
          display: none;
        }
        .card {
          position: relative;
          flex: 0 0 170px;
          aspect-ratio: 9 / 16;
          padding: 0;
          border: 0;
          border-radius: 16px;
          overflow: hidden;
          background: #e5e7eb;
          cursor: pointer;
          scroll-snap-align: start;
        }
        .card-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          pointer-events: none;
        }
        .placeholder {
          position: absolute;
          inset: 0;
          background: #1f2937 center / cover no-repeat;
          background-image: linear-gradient(
            160deg,
            #be185d,
            #7c3aed 60%,
            #1f2937
          );
        }
        .play {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: rgba(0, 0, 0, 0.5);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          padding-left: 3px;
        }
        .card-fade {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 18%;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.4), transparent);
          pointer-events: none;
        }
        .card:focus-visible {
          outline: 3px solid #111827;
          outline-offset: 3px;
        }
        .arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 2;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 0;
          background: #fff;
          color: #111827;
          font-size: 26px;
          line-height: 1;
          padding-bottom: 3px;
          cursor: pointer;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.18);
        }
        .arrow.left {
          left: 0;
        }
        .arrow.right {
          right: 0;
        }

        .viewer {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: #000;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .viewer-video {
          width: 100%;
          height: 100%;
          object-fit: contain;
          background: #000;
        }
        .ig-box {
          height: 100%;
          max-width: 100%;
          aspect-ratio: 9 / 16;
          background: #000;
        }
        .ig-frame {
          width: 100%;
          height: 100%;
          border: 0;
        }
        .close {
          position: absolute;
          top: max(16px, env(safe-area-inset-top));
          right: 16px;
          z-index: 3;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 0;
          background: rgba(255, 255, 255, 0.22);
          color: #fff;
          font-size: 20px;
          cursor: pointer;
          backdrop-filter: blur(6px);
        }
        .v-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 3;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 0;
          background: rgba(255, 255, 255, 0.22);
          color: #fff;
          font-size: 30px;
          line-height: 1;
          padding-bottom: 4px;
          cursor: pointer;
          backdrop-filter: blur(6px);
        }
        .v-left {
          left: 16px;
        }
        .v-right {
          right: 16px;
        }

        @media (max-width: 640px) {
          .trend {
            padding: 20px 0 24px;
          }
          .trend-wrap {
            padding: 0 12px;
          }
          .trend-row {
            gap: 10px;
          }
          .card {
            flex-basis: 140px;
            border-radius: 14px;
          }
          .arrow,
          .v-arrow {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
