import {
  Canvas,
} from "@react-three/fiber";

import {
  memo,
  Suspense,
} from "react";

import type {
  RefObject,
} from "react";

import RatriWorld from "../scene/RatriWorld";
import Intro from "../ui/Intro";

import useScrollProgress from "../hooks/useScrollProgress";

type SceneCanvasProps = {
  progressRef: React.RefObject<number>;
};

/*
 * The Three.js canvas is deliberately memoized.
 *
 * App.tsx receives React scroll updates because Intro
 * needs them, but the WebGL scene should not be
 * reconciled every time the user scrolls.
 */
const SceneCanvas = memo(
  function SceneCanvas({
    progressRef,
  }: SceneCanvasProps) {
    return (
      <div className="ratri-canvas">
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{
            position: [
              0,
              3.4,
              20,
            ],
            fov: 48,
            near: 0.1,
            far: 200,
          }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference:
              "high-performance",
          }}
        >
          <Suspense fallback={null}>
            <RatriWorld
              progressRef={
                progressRef
              }
            />
          </Suspense>
        </Canvas>
      </div>
    );
  }
);

export default function App() {
  const {
    progress,
    progressRef,
  } = useScrollProgress();

  return (
    <main className="ratri-app">

      {/*
       * React owns the scene container, but the
       * actual Three.js component is isolated from
       * scroll-driven React renders.
       */}
      <SceneCanvas
        progressRef={
          progressRef
        }
      />

      {/*
       * Intro still receives React state.
       *
       * This preserves the existing fade behaviour.
       */}
      <Intro
        progress={progress}
      />

      <div className="scroll-space" />

    </main>
  );
}