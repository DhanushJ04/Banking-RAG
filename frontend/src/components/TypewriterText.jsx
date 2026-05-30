import {
  useEffect,
  useState,
} from "react";

import ReactMarkdown from "react-markdown";

import remarkGfm from "remark-gfm";


function TypewriterText({ text, animate = true, }) {

  const [displayedText, setDisplayedText] =
    useState("");


  useEffect(() => {

  if (!animate) {

    setDisplayedText(text);

    return;
  }

  setDisplayedText("");

  let currentIndex = 0;

  const speed = 3;

  const interval = setInterval(() => {

    currentIndex += speed;

    setDisplayedText(
      text.slice(0, currentIndex)
    );

    if (currentIndex >= text.length) {

      clearInterval(interval);
    }

  }, 15);

  return () => clearInterval(interval);

}, [text, animate]);

  return (

    <div
      className="
        prose
        prose-invert
        max-w-none

        prose-p:text-gray-200
        prose-p:leading-8

        prose-headings:text-white

        prose-strong:text-white

        prose-li:text-gray-200

        prose-code:text-emerald-300

        prose-pre:bg-black/40
        prose-pre:border
        prose-pre:border-white/10

        prose-blockquote:border-emerald-500

        prose-table:border-collapse
        prose-th:border
        prose-td:border

        prose-th:border-white/10
        prose-td:border-white/10

        prose-th:bg-white/5

        prose-a:text-emerald-400
      "
    >

      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
      >

        {displayedText}

      </ReactMarkdown>

    </div>
  );
}

export default TypewriterText;