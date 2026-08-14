import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

import RatriWorld from "../scene/RatriWorld";
import Intro from "../ui/Intro";

import useScrollProgress from "../hooks/useScrollProgress";

export default function App() {
  const {
    progress,
    progressRef,
  } = useScrollProgress();

  return (
    <main className="ratri-app">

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

      {/*
       * Intro continues using React state.
       *
       * We are deliberately NOT changing its
       * behaviour in this optimization pass.
       */}
      <Intro
        progress={progress}
      />

      <div className="scroll-space" />
    </main>
  );
}