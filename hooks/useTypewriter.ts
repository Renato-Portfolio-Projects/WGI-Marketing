import { useState, useEffect } from "react";

const PHRASES = [
  "turn ad spend into real results",
  "scale with data-driven ad campaigns",
  "stop guessing and start converting",
];

const TYPING_SPEED = 80;
const DELETING_SPEED = 40;
const PAUSE_AFTER_TYPE = 2000;

// Module-level: survives component unmount/remount across page navigations.
// Once the first cycle completes, the motto appears immediately on return visits.
let globalCycleComplete = false;

export function useTypewriter() {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [cycleComplete, setCycleComplete] = useState(globalCycleComplete);

  useEffect(() => {
    const currentPhrase = PHRASES[phraseIndex];

    if (!isDeleting && displayText === currentPhrase) {
      if (phraseIndex === PHRASES.length - 1 && !cycleComplete) {
        globalCycleComplete = true;
        setCycleComplete(true);
      }
      const id = setTimeout(() => setIsDeleting(true), PAUSE_AFTER_TYPE);
      return () => clearTimeout(id);
    }

    if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % PHRASES.length);
      return;
    }

    const speed = isDeleting ? DELETING_SPEED : TYPING_SPEED;
    const id = setTimeout(() => {
      setDisplayText(
        isDeleting
          ? currentPhrase.slice(0, displayText.length - 1)
          : currentPhrase.slice(0, displayText.length + 1)
      );
    }, speed);

    return () => clearTimeout(id);
  }, [displayText, isDeleting, phraseIndex, cycleComplete]);

  return { displayText, cycleComplete };
}
