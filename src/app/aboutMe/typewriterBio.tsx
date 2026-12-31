"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { FaTerminal } from "react-icons/fa6";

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
    segments.push({
      type: match[1] as "highlight" | "mindGroupLink",
      text: match[2],
    });
    lastIndex = TAG_REGEX.lastIndex;
  }
  if (lastIndex < raw.length) {
    segments.push({ type: "text", text: raw.slice(lastIndex) });
  }

  return segments;
}

// Cursor que não ocupa espaço, para a quebra de linha não mudar enquanto digita.
function Cursor({ blink }: { blink: boolean }) {
  return (
    <span aria-hidden className="relative">
      <span
        className={`absolute left-0 top-[0.1em] h-[1.1em] w-[0.5em] bg-violet-600 dark:bg-violet-400 ${blink ? "terminal-cursor" : ""}`}
      />
    </span>
  );
}

// O texto inteiro já está no layout; o que falta digitar fica invisível.
function split(text: string, visible: number) {
  const cut = Math.max(visible, 0);
  return [
    text.slice(0, cut),
    <span key="rest" className="opacity-0">
      {text.slice(cut)}
    </span>,
  ] as const;
}

function renderSegments(
  segments: Segment[],
  visible: number,
  cursor: React.ReactNode,
) {
  let consumed = 0;

  return segments.map((segment, index) => {
    const remaining = visible - consumed;
    consumed += segment.text.length;

    const [shown, rest] = split(segment.text, remaining);
    const hasCursor = remaining > 0 && remaining <= segment.text.length;
    const content = (
      <>
        {shown}
        {hasCursor && cursor}
        {rest}
      </>
    );

    if (segment.type === "highlight") {
      return (
        <span key={index} className="text-violet-600 dark:text-violet-400">
          {content}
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
          {content}
        </a>
      );
    }

    return <span key={index}>{content}</span>;
  });
}

// ritmo da digitação, em ms
const COMMAND_DELAY = 45; // o comando é "digitado" devagar
const ENTER_DELAY = 450; // pausa antes da saída aparecer
const CHAR_DELAY = 11;
const COMMA_PAUSE = 110;
const SENTENCE_PAUSE = 260;

export function TypewriterBio() {
  const t = useTranslations("AboutMe");
  const greeting = t("terminalGreeting");

  const blocks = [
    parseSegments(t.raw("bio1")),
    parseSegments(t.raw("bio2")),
    parseSegments(t.raw("bio3")),
  ];
  const blockTexts = blocks.map((segments) =>
    segments.map((segment) => segment.text).join(""),
  );
  const fullText = greeting + blockTexts.join("");
  const totalLength = fullText.length;

  const [revealed, setRevealed] = useState(totalLength);
  const [started, setStarted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // O servidor manda o texto completo; some antes da primeira pintura, a não
  // ser que a pessoa tenha pedido menos movimento.
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setRevealed(0);
  }, []);

  // Só começa a digitar quando o terminal aparece na tela.
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // um caractere por vez, com pausas na pontuação
  useEffect(() => {
    if (!started || revealed >= totalLength) return;

    const last = fullText[revealed - 1];
    let delay = CHAR_DELAY;
    if (revealed < greeting.length) delay = COMMAND_DELAY;
    else if (revealed === greeting.length) delay = ENTER_DELAY;
    else if (last === ",") delay = COMMA_PAUSE;
    else if (".!?".includes(last) && fullText[revealed] === " ")
      delay = SENTENCE_PAUSE;

    const id = setTimeout(() => setRevealed(revealed + 1), delay);
    return () => clearTimeout(id);
  }, [started, revealed, totalLength, fullText, greeting.length]);

  const done = revealed >= totalLength;
  const typingCommand = revealed <= greeting.length;
  const [command, commandRest] = split(greeting, revealed);

  let offset = greeting.length;

  return (
    // clicar pula a animação
    <div
      ref={containerRef}
      onClick={() => setRevealed(totalLength)}
      className="mb-3 rounded-md border border-zinc-200 bg-zinc-50 text-gray-700 dark:border-gray-700 dark:bg-black dark:text-gray-400 lg:text-xl"
    >
      <div className="flex items-center gap-2.5 border-b border-zinc-200 py-2.5 pl-4 dark:border-b-gray-700">
        <FaTerminal className="size-4 text-zinc-500" />

        <p className="whitespace-nowrap font-mono text-[10px] text-green-400 lg:text-base">
          <span className="text-yellow-400">$</span> echo{" "}
          <span className="text-violet-800 dark:text-white">
            &quot;{command}
            {typingCommand && <Cursor blink={revealed === 0} />}
            {commandRest}&quot;
          </span>
        </p>
      </div>

      <div className="rounded-md bg-white p-4 font-mono text-[15px] text-zinc-800 shadow-lg dark:bg-zinc-950 dark:text-zinc-300">
        {blocks.map((segments, index) => {
          const visible = revealed - offset;
          offset += blockTexts[index].length;

          return (
            <p key={index} className={index > 0 ? "mt-[1lh]" : undefined}>
              {renderSegments(
                segments,
                visible,
                <Cursor
                  blink={done || ".!?".includes(fullText[revealed - 1])}
                />,
              )}
            </p>
          );
        })}
      </div>
    </div>
  );
}
