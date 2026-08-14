import {
  useFrame,
  useThree,
} from "@react-three/fiber";

import { useRef } from "react";
import * as THREE from "three";

import RatriCamera from "./RatriCamera";

import TempleGate from "./architecture/TempleGate";
import StonePath from "./architecture/StonePath";
import Mandapa from "./architecture/Mandapa";

import NightSky from "./atmosphere/NightSky";
import DiyaField from "./atmosphere/DiyaField";
import Moon from "./atmosphere/Moon";
import Fireflies from "./atmosphere/Fireflies";
import MoonLight from "./atmosphere/MoonLight";
import Mist from "./atmosphere/Mist";

import PostProcessing from "./effects/PostProcessing";
import Environment from "./environment/Environment";

import {
  RATRI_COLORS,
  RATRI_RENDER,
} from "../visual/constants";

type Props = {
  progress: number;
};

export default function RatriWorld({
  progress,
}: Props) {
  const { scene } =
    useThree();

  const fogDensity =
    useRef(
      RATRI_RENDER.fog
        .initialDensity
    );

  useFrame(() => {
    const visibility =
      THREE.MathUtils.lerp(
        RATRI_RENDER.fog
          .initialDensity,

        RATRI_RENDER.fog
          .finalDensity,

        progress
      );

    fogDensity.current +=
      (visibility -
        fogDensity.current) *
      0.02;

    if (
      scene.fog instanceof
      THREE.FogExp2
    ) {
      scene.fog.density =
        fogDensity.current;
    }
  });

  return (
    <>
      <color
        attach="background"
        args={[
          RATRI_COLORS.background,
        ]}
      />

      <fogExp2
        attach="fog"
        args={[
          RATRI_COLORS.atmosphere
            .fog,
          RATRI_RENDER.fog
            .initialDensity,
        ]}
      />

      {/* Base night illumination */}
      <ambientLight
        color={
          RATRI_RENDER.ambient
            .color
        }
        intensity={
          RATRI_RENDER.ambient
            .intensity
        }
      />

      {/* Cool directional moonlight */}
      <directionalLight
        color={
          RATRI_RENDER.moon
            .color
        }
        intensity={
          RATRI_RENDER.moon
            .intensity
        }
        position={[-12, 18, 8]}
        castShadow
        shadow-mapSize-width={
          RATRI_RENDER.shadowMapSize
        }
        shadow-mapSize-height={
          RATRI_RENDER.shadowMapSize
        }
        shadow-camera-near={1}
        shadow-camera-far={80}
        shadow-camera-left={-25}
        shadow-camera-right={25}
        shadow-camera-top={25}
        shadow-camera-bottom={-25}
        shadow-bias={-0.0002}
      />

      {/* Warm architectural bounce.
          Actual diya lights will provide
          the strongest warm sources later. */}
      <pointLight
        color={
          RATRI_RENDER
            .architecturalFill
            .color
        }
        intensity={
          0.48
        }
        distance={20}
        decay={2}
        position={[0, 2.2, -4]}
      />

      <RatriCamera
        progress={progress}
      />

      <NightSky />

      <Moon />

      <MoonLight />

      <Fireflies />

      <Mist />

      <Environment />

      <group
        position={[0, 0, -2]}
      >
        <StonePath />

        <Mandapa />

        <TempleGate />

        <DiyaField />
      </group>

      {/* Ground */}
      <mesh
        rotation={[
          -Math.PI / 2,
          0,
          0,
        ]}
        position={[
          0,
          0,
          -8,
        ]}
        receiveShadow
      >
        <planeGeometry
          args={[80, 120]}
        />

        <meshStandardMaterial
          color="#171310"
          roughness={0.96}
          metalness={0.01}
        />
      </mesh>

      <PostProcessing />
    </>
  );
}