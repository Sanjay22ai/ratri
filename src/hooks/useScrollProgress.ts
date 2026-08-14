import {
  useEffect,
  useRef,
  useState,
} from "react";

export default function useScrollProgress() {
  /*
   * React state is retained because the UI layer
   * (Intro) needs to react to scroll progress.
   */
  const [progress, setProgress] =
    useState(0);

  /*
   * The Three.js scene uses this ref directly.
   *
   * Updating a ref does NOT trigger a React render.
   */
  const progressRef =
    useRef(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      /*
       * If multiple scroll events arrive before the
       * browser gets a chance to render, only process
       * the latest one.
       */
      if (frame !== 0) {
        return;
      }

      frame = requestAnimationFrame(() => {
        frame = 0;

        const maxScroll =
          document.documentElement
            .scrollHeight -
          window.innerHeight;

        if (maxScroll <= 0) {
          progressRef.current = 0;

          setProgress((previous) =>
            previous === 0
              ? previous
              : 0
          );

          return;
        }

        const value =
          window.scrollY /
          maxScroll;

        const nextProgress =
          Math.min(
            Math.max(value, 0),
            1
          );

        /*
         * IMPORTANT:
         *
         * This is the value consumed by
         * the Three.js animation loop.
         */
        progressRef.current =
          nextProgress;

        /*
         * UI state is still updated.
         *
         * We preserve the existing behaviour
         * of Intro.tsx.
         */
        setProgress(
          nextProgress
        );
      });
    };

    window.addEventListener(
      "scroll",
      update,
      {
        passive: true,
      }
    );

    window.addEventListener(
      "resize",
      update
    );

    /*
     * Establish initial progress.
     */
    update();

    return () => {
      if (frame !== 0) {
        cancelAnimationFrame(frame);
      }

      window.removeEventListener(
        "scroll",
        update
      );

      window.removeEventListener(
        "resize",
        update
      );
    };
  }, []);

  return {
    progress,
    progressRef,
  };
}