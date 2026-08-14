import {
  useFrame,
  useThree,
} from "@react-three/fiber";

import { RefObject, useRef } from "react";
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

import Environment from "./environment/Environment";

import PostProcessing from "./effects/PostProcessing";

type Props = {
  progressRef: RefObject<number>;
};

export default function RatriWorld({
  progressRef,
}: Props) {
  const { scene } = useThree();

  /*
   * Fog density is intentionally kept in a ref.
   *
   * This allows the fog to be animated inside the
   * Three.js render loop without causing React
   * re-renders.
   */
  const fogDensity = useRef(0.018);

  useFrame(() => {
    /*
     * Read scroll progress directly from the ref.
     *
     * IMPORTANT:
     * We are not changing the existing fog behaviour.
     * Only the source of the progress value has changed.
     */
    const progress =
      progressRef.current;

    /*
     * Dhyāna is intentionally restrained.
     *
     * As the visitor approaches the architecture,
     * the world becomes slightly more visible.
     *
     * Existing values are preserved:
     *
     * 0.018 → 0.028
     */
    const visibility =
      THREE.MathUtils.lerp(
        0.018,
        0.028,
        progress
      );

    fogDensity.current +=
      (
        visibility -
        fogDensity.current
      ) * 0.02;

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
      {/* --------------------------------
          WORLD BACKGROUND
      --------------------------------- */}

      <color
        attach="background"
        args={["#050506"]}
      />

      <fogExp2
        attach="fog"
        args={[
          "#080707",
          0.018,
        ]}
      />

      {/* --------------------------------
          BASE LIGHTING
      --------------------------------- */}

      <ambientLight
        color="#342b25"
        intensity={0.7}
      />

      <directionalLight
        color="#aaa6b6"
        intensity={1.15}
        position={[
          -12,
          18,
          8,
        ]}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={80}
        shadow-camera-left={-25}
        shadow-camera-right={25}
        shadow-camera-top={25}
        shadow-camera-bottom={-25}
        shadow-bias={-0.0002}
      />

      <pointLight
        color="#a96d3d"
        intensity={0.65}
        distance={18}
        decay={2}
        position={[
          0,
          3,
          -8,
        ]}
      />

      {/* --------------------------------
          CAMERA
      --------------------------------- */}

      <RatriCamera
        progressRef={progressRef}
      />

      {/* --------------------------------
          NIGHT ATMOSPHERE
      --------------------------------- */}

      <NightSky />

      <Moon />

      <MoonLight />

      <Fireflies />

      <Mist />

      {/* --------------------------------
          ENVIRONMENT
      --------------------------------- */}

      <Environment />

      {/* --------------------------------
          TEMPLE WORLD
      --------------------------------- */}

      <group
        position={[
          0,
          0,
          -2,
        ]}
      >
        <StonePath />

        <Mandapa />

        <TempleGate />

        <DiyaField />
      </group>

      {/* --------------------------------
          GROUND
      --------------------------------- */}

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
      >
        <planeGeometry
          args={[
            80,
            120,
          ]}
        />

        <meshStandardMaterial
          color="#100d0c"
          roughness={1}
          metalness={0}
        />
      </mesh>

      {/* --------------------------------
          POST PROCESSING
      --------------------------------- */}

      <PostProcessing />
    </>
  );
}