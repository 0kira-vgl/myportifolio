"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

type Segment = {
  type: "text" | "highlight" | "mindGroupLink";
  text: string;
};

const TAG_REGEX = /<(highlight|mindGroupLink)>(.*?)<\/\1>/g;

function parseSegments(raw: string): Segment[] {
  const segments: Segment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  TAG_REGEX.lastIndex = 0;
  while ((match = TAG_REGEX.exec(raw)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: "text", text: raw.slice(lastIndex, match.index) });
    }
    segments.push({ type: match[1] as "highlight" | "mindGroupLink", text: match[2] });
    lastIndex = TAG_REGEX.lastIndex;
  }
  if (lastIndex < raw.length) {
    segments.push({ type: "text", text: raw.slice(lastIndex) });
  }

  return segments;
}

function renderSegments(segments: Segment[], revealedChars: number) {
  let consumed = 0;

  return segments.map((segment, index) => {
    const remaining = revealedChars - consumed;
    consumed += segment.text.length;

    if (remaining <= 0) return null;

    const visibleText = segment.text.slice(0, remaining);

    if (segment.type === "highlight") {
      return (
        <span key={index} className="text-violet-600 dark:text-violet-400">
          {visibleText}
        </span>
      );
    }

    if (segment.type === "mindGroupLink") {
      return (
        <a
          key={index}
          href="https://www.linkedin.com/company/mind-tech/"
          target="_blank"
          rel="noopener noreferrer"
          className="relative text-violet-600 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full dark:text-violet-400"
        >
          {visibleText}
        </a>
      );
    }

    return <span key={index}>{visibleText}</span>;
  });
}

const MIN_DELAY_MS = 2;
const MAX_DELAY_MS = 8;
const PAUSE_CHARS = new Set([".", ",", "!", "?"]);
const PAUSE_MS = 50;

export function TypewriterBio() {
  const t = useTranslations("AboutMe");

  const blocks = [
    parseSegments(t.raw("bio1")),
    parseSegments(t.raw("bio2")),
    parseSegments(t.raw("bio3")),
  ];
  const blockLengths = blocks.map((segments) =>
    segments.reduce((acc, segment) => acc + segment.text.length, 0),
  );
  const totalLength = blockLengths.reduce((a, b) => a + b, 0);
  const fullText = blocks
    .flatMap((segments) => segments.map((segment) => segment.text))
    .join("");

  const [revealed, setRevealed] = useState(totalLength);
  const [animating, setAnimating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Matches the server-rendered full text on first paint, then hides it
  // before the browser paints, so there's no flash of text before the
  // typing animation starts.
  useLayoutEffect(() => {
    setRevealed(0);
  }, []);

  // Only starts typing once the terminal actually scrolls into view, so it
  // doesn't run while the user is still on an earlier section.
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimating(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!animating) return;

    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    // Random step size and delay per character (plus a pause after
    // punctuation) so the reveal reads like natural typing instead of a
    // uniform mechanical tick.
    function scheduleNext(current: number) {
      if (cancelled) return;
      if (current >= totalLength) {
        setAnimating(false);
        return;
      }

      const step = 3 + Math.floor(Math.random() * 4);
      const next = Math.min(current + step, totalLength);
      setRevealed(next);

      const lastChar = fullText[next - 1];
      const pause = lastChar && PAUSE_CHARS.has(lastChar) ? PAUSE_MS : 0;
      const delay =
        MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS) + pause;

      timeoutId = setTimeout(() => scheduleNext(next), delay);
    }

    scheduleNext(revealed);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animating]);

  function renderRevealed(revealedCount: number, showCursor: boolean) {
    let offset = 0;
    const revealedInBlocks = blockLengths.map((blockLength) => {
      const blockStart = offset;
      offset += blockLength;
      return Math.min(Math.max(revealedCount - blockStart, 0), blockLength);
    });
    const cursorBlockIndex = revealedInBlocks.reduce(
      (lastIndex, revealedInBlock, blockIndex) =>
        revealedInBlock > 0 ? blockIndex : lastIndex,
      -1,
    );

    return blocks.map((segments, blockIndex) => {
      const revealedInBlock = revealedInBlocks[blockIndex];

      if (revealedInBlock <= 0) return null;

      return (
        <span key={blockIndex}>
          {blockIndex > 0 && (
            <>
              <br />
              <br />
            </>
          )}
          {renderSegments(segments, revealedInBlock)}
          {showCursor && blockIndex === cursorBlockIndex && (
            <span
              aria-hidden
              className="terminal-cursor ml-0.5 inline-block h-[1em] w-[0.5em] translate-y-[0.15em] bg-violet-600 align-middle dark:bg-violet-400"
            />
          )}
        </span>
      );
    });
  }

  return (
    <div ref={containerRef} className="grid">
      {/* Reserves the final text height so the terminal box doesn't shrink while typing. */}
      <div aria-hidden className="invisible col-start-1 row-start-1">
        {renderRevealed(totalLength, false)}
      </div>
      <div className="col-start-1 row-start-1">
        {renderRevealed(revealed, revealed < totalLength)}
      </div>
    </div>
  );
}
