import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { RATRI_COLORS } from "../../visual/constants";

type DiyaProps = {
  position: [number, number, number];
  phase: number;
  intensity?: number;
};

/*
 * ------------------------------------------------------------
 * Soft radial glow texture
 * ------------------------------------------------------------
 *
 * The glow uses a radial texture instead of a transparent
 * square plane. This prevents visible rectangular edges.
 */
function createGlowTexture() {
  const size = 256;

  const canvas = document.createElement("canvas");

  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error(
      "Unable to create diya glow texture"
    );
  }

  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );

  gradient.addColorStop(
    0,
    "rgba(255, 225, 150, 0.30)"
  );

  gradient.addColorStop(
    0.18,
    "rgba(255, 190, 90, 0.20)"
  );

  gradient.addColorStop(
    0.42,
    "rgba(230, 145, 55, 0.09)"
  );

  gradient.addColorStop(
    0.7,
    "rgba(180, 100, 35, 0.025)"
  );

  gradient.addColorStop(
    1,
    "rgba(120, 70, 25, 0)"
  );

  ctx.fillStyle = gradient;

  ctx.fillRect(
    0,
    0,
    size,
    size
  );

  const texture = new THREE.CanvasTexture(
    canvas
  );

  texture.colorSpace =
    THREE.SRGBColorSpace;

  texture.needsUpdate = true;

  return texture;
}

/*
 * ------------------------------------------------------------
 * Individual Diya
 * ------------------------------------------------------------
 */
function Diya({
  position,
  phase,
  intensity = 1,
}: DiyaProps) {
  const flame =
    useRef<THREE.Group>(null);

  const light =
    useRef<THREE.PointLight>(null);

  const glowTexture = useMemo(
    () => createGlowTexture(),
    []
  );

  useFrame(({ clock }) => {
    const time =
      clock.elapsedTime;

    /*
     * Multiple frequencies create a more organic flame
     * flicker instead of a simple repetitive pulse.
     */
    const flicker =
      Math.sin(
        time * 8 +
          phase
      ) *
        0.08 +
      Math.sin(
        time * 13.7 +
          phase * 2
      ) *
        0.045 +
      Math.sin(
        time * 21.3 +
          phase * 0.5
      ) *
        0.025;

    /*
     * Animate flame shape.
     */
    if (flame.current) {
      const scale =
        1 + flicker;

      flame.current.scale.set(
        0.9 + flicker * 0.7,
        scale,
        0.9 + flicker * 0.7
      );

      flame.current.position.y =
        0.48 +
        Math.sin(
          time * 7 +
            phase
        ) *
          0.018;
    }

    /*
     * Animate the actual illumination.
     *
     * The variation remains subtle so the scene feels
     * naturally illuminated rather than like a game effect.
     */
    if (light.current) {
      light.current.intensity =
        intensity *
        (
          0.85 +
          flicker * 0.8
        );
    }
  });

  return (
    <group position={position}>

      {/* ==================================================
          DIYA VESSEL
          ================================================== */}

      <mesh
        position={[0, 0.11, 0]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry
          args={[
            0.22,
            0.32,
            0.16,
            24,
          ]}
        />

        <meshStandardMaterial
          color="#70412a"
          roughness={0.82}
          metalness={0.02}
        />
      </mesh>

      {/* Inner oil cup */}
      <mesh
        position={[0, 0.2, 0]}
        castShadow
      >
        <cylinderGeometry
          args={[
            0.17,
            0.21,
            0.08,
            24,
          ]}
        />

        <meshStandardMaterial
          color="#241713"
          roughness={0.92}
          metalness={0}
        />
      </mesh>

      {/* Decorative rim */}
      <mesh
        position={[0, 0.22, 0]}
      >
        <torusGeometry
          args={[
            0.2,
            0.025,
            8,
            24,
          ]}
        />

        <meshStandardMaterial
          color="#9a633b"
          roughness={0.62}
          metalness={0.12}
        />
      </mesh>

      {/* ==================================================
          WICK
          ================================================== */}

      <mesh
        position={[
          0,
          0.31,
          0,
        ]}
      >
        <cylinderGeometry
          args={[
            0.018,
            0.022,
            0.12,
            8,
          ]}
        />

        <meshStandardMaterial
          color="#1a110c"
          roughness={1}
        />
      </mesh>

      {/* ==================================================
          FLAME
          ================================================== */}

      <group
        ref={flame}
        position={[
          0,
          0.48,
          0,
        ]}
      >
        {/* Outer flame */}
        <mesh
          scale={[
            0.14,
            0.34,
            0.14,
          ]}
        >
          <sphereGeometry
            args={[
              1,
              16,
              16,
            ]}
          />

          <meshStandardMaterial
            color={
              RATRI_COLORS.fire.flame
            }
            emissive={
              RATRI_COLORS.fire.glow
            }
            emissiveIntensity={2.2}
            roughness={0.4}
            metalness={0}
          />
        </mesh>

        {/* Hot inner core */}
        <mesh
          position={[
            0,
            -0.07,
            0,
          ]}
          scale={[
            0.07,
            0.2,
            0.07,
          ]}
        >
          <sphereGeometry
            args={[
              1,
              12,
              12,
            ]}
          />

          <meshStandardMaterial
            color={
              RATRI_COLORS.fire.core
            }
            emissive={
              RATRI_COLORS.fire.core
            }
            emissiveIntensity={4}
            roughness={0.25}
            metalness={0}
          />
        </mesh>
      </group>

      {/* ==================================================
          SOFT GLOW
          ================================================== */}

      <sprite
        position={[
          0,
          0.5,
          0,
        ]}
        scale={[
          2.4,
          2.4,
          1,
        ]}
      >
        <spriteMaterial
          map={glowTexture}
          color={
            RATRI_COLORS.fire.glow
          }
          transparent
          opacity={0.42}
          depthWrite={false}
          depthTest
          blending={
            THREE.AdditiveBlending
          }
          toneMapped={false}
        />
      </sprite>

      {/* ==================================================
          ACTUAL LOCAL LIGHT
          ================================================== */}

      <pointLight
        ref={light}
        color="#ffad5c"
        intensity={
          1.35 * intensity
        }
        distance={4.5}
        decay={2}
        castShadow={false}
      />
    </group>
  );
}

/*
 * ------------------------------------------------------------
 * Diya Field
 * ------------------------------------------------------------
 *
 * The diyas follow the path toward the temple rather than
 * being randomly distributed.
 */
export default function DiyaField() {
  const diyas = useMemo<
    Array<{
      position: [number, number, number];
      phase: number;
      intensity: number;
    }>
  >(() => {
    /*
     * Explicitly type result as an array containing
     * THREE-style coordinate tuples.
     *
     * Without this annotation TypeScript infers:
     *
     * number[]
     *
     * instead of:
     *
     * [number, number, number]
     */
    const result: Array<{
      position: [number, number, number];
      phase: number;
      intensity: number;
    }> = [];

    /*
     * Six rows on either side of the path.
     */
    for (
      let row = 0;
      row < 6;
      row++
    ) {
      const z =
        5 -
        row * 4.6;

      const intensity =
        row === 0
          ? 1.15
          : 0.9;

      /*
       * Left diya.
       */
      result.push({
        position: [
          -3.05,
          0,
          z,
        ],
        phase:
          row * 1.37,
        intensity,
      });

      /*
       * Right diya.
       */
      result.push({
        position: [
          3.05,
          0,
          z,
        ],
        phase:
          row * 1.37 +
          Math.PI,
        intensity,
      });
    }

    return result;
  }, []);

  return (
    <group>
      {diyas.map(
        (diya, index) => (
          <Diya
            key={index}
            position={
              diya.position
            }
            phase={
              diya.phase
            }
            intensity={
              diya.intensity
            }
          />
        )
      )}
    </group>
  );
}