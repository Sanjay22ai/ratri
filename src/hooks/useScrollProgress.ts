import {
  useEffect,
  useRef,
  useState,
} from "react";

export default function useScrollProgress() {
  /*
   * Used only by React UI.
   */
  const [
    progress,
    setProgress,
  ] = useState(0);

  /*
   * Used by the Three.js render loop.
   *
   * Updating this does not trigger React.
   */
  const progressRef =
    useRef<number>(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      /*
       * Coalesce multiple scroll events into
       * a single browser animation frame.
       */
      if (frame !== 0) {
        return;
      }

      frame =
        requestAnimationFrame(() => {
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

          const raw =
            window.scrollY /
            maxScroll;

          const nextProgress =
            Math.min(
              Math.max(raw, 0),
              1
            );

          /*
           * Three.js gets the value immediately.
           */
          progressRef.current =
            nextProgress;

          /*
           * React UI gets the same value.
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