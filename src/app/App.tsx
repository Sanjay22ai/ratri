import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import * as THREE from "three";

import RatriWorld from "../scene/RatriWorld";
import Intro from "../ui/Intro";
import useScrollProgress from "../hooks/useScrollProgress";

export default function App() {
  const progress =
    useScrollProgress();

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
          onCreated={({ gl }) => {
            gl.outputColorSpace =
              THREE.SRGBColorSpace;

            gl.toneMapping =
              THREE.ACESFilmicToneMapping;

            gl.toneMappingExposure =
              0.9;
          }}
        >
          <Suspense fallback={null}>
            <RatriWorld
              progress={progress}
            />
          </Suspense>
        </Canvas>
      </div>

      <Intro progress={progress} />

      <div className="scroll-space" />
    </main>
  );
}