import { useEffect, useState } from "react";

export default function useTypewriter(
  words,
  { type = 70, erase = 35, hold = 1400, enabled = true } = {}
) {
  const [text, setText] = useState(enabled ? "" : words[0]);
  const key = words.join("|");

  useEffect(() => {
    if (!enabled) {
      setText(words[0]);
      return;
    }
    let i = 0;
    let j = 0;
    let deleting = false;
    let timer;

    const tick = () => {
      const word = words[i];
      if (!deleting) {
        j += 1;
        setText(word.slice(0, j));
        if (j === word.length) {
          deleting = true;
          timer = setTimeout(tick, hold);
          return;
        }
        timer = setTimeout(tick, type);
      } else {
        j -= 1;
        setText(word.slice(0, j));
        if (j === 0) {
          deleting = false;
          i = (i + 1) % words.length;
          timer = setTimeout(tick, 300);
          return;
        }
        timer = setTimeout(tick, erase);
      }
    };

    timer = setTimeout(tick, 600);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, enabled, type, erase, hold]);

  return text;
}