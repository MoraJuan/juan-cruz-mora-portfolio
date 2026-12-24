import { useCallback, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { Project } from "@/lib/types";

/** Names shared with .case-panel and .case-cover in globals.css. */
function setMorphNames(card: HTMLElement, on: boolean, withCover = on) {
  const cover = card.querySelector<HTMLElement>(".cover");
  card.style.viewTransitionName = on ? "case-panel" : "";
  if (cover) cover.style.viewTransitionName = withCover ? "case-cover" : "";
}

/**
 * Once scrolled out of the case, the cover would fly in from outside the panel.
 * Drops its name in that case and reports whether it still takes part.
 */
function keepCoverIfVisible() {
  const panel = document.querySelector<HTMLElement>(".case-panel");
  const cover = panel?.querySelector<HTMLElement>(".case-cover");
  if (!panel || !cover) return false;
  if (panel.scrollTop < cover.offsetHeight / 2) return true;
  cover.style.viewTransitionName = "none";
  return false;
}

function canMorph() {
  return (
    "startViewTransition" in document &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Opens a project by growing its card into the case, and shrinks it back on
 * close. Where view transitions are missing, the case just appears.
 */
export function useCaseTransition() {
  const [active, setActive] = useState<Project | null>(null);
  const cardRef = useRef<HTMLElement | null>(null);
  const latest = useRef<ViewTransition | null>(null);

  const open = useCallback((project: Project, card: HTMLElement) => {
    cardRef.current = card;
    if (!canMorph()) {
      setActive(project);
      return;
    }

    setMorphNames(card, true);
    latest.current = document.startViewTransition(() => {
      // Only one element may hold each name: the open case takes them over.
      setMorphNames(card, false);
      flushSync(() => setActive(project));
    });
  }, []);

  const close = useCallback(() => {
    const card = cardRef.current;
    if (!card || !canMorph()) {
      setActive(null);
      card?.focus({ preventScroll: true });
      return;
    }

    const withCover = keepCoverIfVisible();
    const transition = document.startViewTransition(() => {
      flushSync(() => setActive(null));
      setMorphNames(card, true, withCover);
      card.focus({ preventScroll: true });
    });
    latest.current = transition;
    void transition.finished.finally(() => {
      // A newer transition may already be using the names.
      if (latest.current === transition) setMorphNames(card, false);
    });
  }, []);

  return { active, open, close };
}
