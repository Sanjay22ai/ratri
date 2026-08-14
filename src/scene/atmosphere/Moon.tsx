import { useMemo } from "react";
import * as THREE from "three";

import {
  RATRI_COLORS,
} from "../../visual/constants";

function createMoonTexture() {
  const size = 512;

  const canvas =
    document.createElement("canvas");

  canvas.width = size;
  canvas.height = size;

  const ctx =
    canvas.getContext("2d");

  if (!ctx) {
    throw new Error(
      "Unable to create moon texture"
    );
  }

  ctx.fillStyle = "#c9c4b7";
  ctx.fillRect(
    0,
    0,
    size,
    size
  );

  const maria = [
    [145, 150, 85],
    [320, 175, 105],
    [260, 330, 72],
    [390, 350, 55],
    [105, 350, 48],
    [330, 80, 42],
  ];

  for (
    const [x, y, radius] of maria
  ) {
    const gradient =
      ctx.createRadialGradient(
        x,
        y,
        radius * 0.15,
        x,
        y,
        radius
      );

    gradient.addColorStop(
      0,
      "rgba(82,79,72,0.30)"
    );

    gradient.addColorStop(
      0.65,
      "rgba(100,96,87,0.18)"
    );

    gradient.addColorStop(
      1,
      "rgba(120,116,106,0)"
    );

    ctx.fillStyle = gradient;

    ctx.beginPath();

    ctx.arc(
      x,
      y,
      radius,
      0,
      Math.PI * 2
    );

    ctx.fill();
  }

  for (
    let i = 0;
    i < 75;
    i++
  ) {
    const x =
      Math.random() * size;

    const y =
      Math.random() * size;

    const radius =
      2 +
      Math.pow(
        Math.random(),
        2
      ) * 14;

    const gradient =
      ctx.createRadialGradient(
        x - radius * 0.25,
        y - radius * 0.25,
        radius * 0.1,
        x,
        y,
        radius
      );

    gradient.addColorStop(
      0,
      "rgba(238,235,226,0.16)"
    );

    gradient.addColorStop(
      0.45,
      "rgba(150,146,137,0.18)"
    );

    gradient.addColorStop(
      0.75,
      "rgba(72,69,63,0.22)"
    );

    gradient.addColorStop(
      1,
      "rgba(100,97,90,0)"
    );

    ctx.fillStyle =
      gradient;

    ctx.beginPath();

    ctx.arc(
      x,
      y,
      radius,
      0,
      Math.PI * 2
    );

    ctx.fill();
  }

  const texture =
    new THREE.CanvasTexture(
      canvas
    );

  texture.colorSpace =
    THREE.SRGBColorSpace;

  texture.needsUpdate = true;

  return texture;
}

function createMoonBumpTexture() {
  const size = 256;

  const canvas =
    document.createElement("canvas");

  canvas.width = size;
  canvas.height = size;

  const ctx =
    canvas.getContext("2d");

  if (!ctx) {
    throw new Error(
      "Unable to create moon bump texture"
    );
  }

  ctx.fillStyle = "#808080";

  ctx.fillRect(
    0,
    0,
    size,
    size
  );

  for (
    let i = 0;
    i < 100;
    i++
  ) {
    const x =
      Math.random() * size;

    const y =
      Math.random() * size;

    const radius =
      1.5 +
      Math.random() * 7;

    const brightness =
      80 +
      Math.random() * 100;

    ctx.fillStyle =
      `rgb(${brightness}, ${brightness}, ${brightness})`;

    ctx.beginPath();

    ctx.arc(
      x,
      y,
      radius,
      0,
      Math.PI * 2
    );

    ctx.fill();
  }

  const texture =
    new THREE.CanvasTexture(
      canvas
    );

  texture.colorSpace =
    THREE.NoColorSpace;

  texture.needsUpdate = true;

  return texture;
}

export default function Moon() {
  const surfaceTexture =
    useMemo(
      () => createMoonTexture(),
      []
    );

  const bumpTexture =
    useMemo(
      () =>
        createMoonBumpTexture(),
      []
    );

  return (
    <group
      position={[
        10,
        13,
        -30,
      ]}
    >
      {/* Moon surface */}
      <mesh>
        <sphereGeometry
          args={[
            2.2,
            96,
            96,
          ]}
        />

        <meshStandardMaterial
          map={surfaceTexture}
          bumpMap={bumpTexture}
          bumpScale={0.055}
          color={
            RATRI_COLORS
              .moon.surface
          }
          roughness={0.96}
          metalness={0}
          emissive="#25231f"
          emissiveIntensity={0.035}
        />
      </mesh>

      {/* Inner halo */}
      <mesh>
        <sphereGeometry
          args={[
            2.65,
            48,
            48,
          ]}
        />

        <meshBasicMaterial
          color={
            RATRI_COLORS
              .moon.soft
          }
          transparent
          opacity={0.055}
          depthWrite={false}
          side={THREE.BackSide}
          blending={
            THREE.AdditiveBlending
          }
        />
      </mesh>

      {/* Outer atmospheric falloff */}
      <mesh>
        <sphereGeometry
          args={[
            3.25,
            48,
            48,
          ]}
        />

        <meshBasicMaterial
          color="#aab7d1"
          transparent
          opacity={0.018}
          depthWrite={false}
          side={THREE.BackSide}
          blending={
            THREE.AdditiveBlending
          }
        />
      </mesh>
    </group>
  );
}