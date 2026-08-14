import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const MIST_COUNT = 22;

function createMistTexture() {
  const canvas = document.createElement("canvas");

  canvas.width = 256;
  canvas.height = 256;

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Unable to create mist texture");
  }

  const gradient = context.createRadialGradient(
    128,
    128,
    0,
    128,
    128,
    128
  );

  /*
   * Soft center.
   *
   * The alpha falls smoothly toward the edges,
   * so the square texture itself becomes invisible.
   */
  gradient.addColorStop(0, "rgba(190, 185, 175, 0.16)");
  gradient.addColorStop(0.25, "rgba(170, 165, 155, 0.10)");
  gradient.addColorStop(0.55, "rgba(145, 140, 132, 0.045)");
  gradient.addColorStop(0.78, "rgba(120, 116, 110, 0.015)");
  gradient.addColorStop(1, "rgba(100, 96, 90, 0)");

  context.fillStyle = gradient;
  context.fillRect(0, 0, 256, 256);

  const texture = new THREE.CanvasTexture(canvas);

  texture.colorSpace = THREE.SRGBColorSpace;

  return texture;
}

type MistParticle = {
  position: THREE.Vector3;
  scale: number;
  speed: number;
  drift: number;
  phase: number;
};

export default function Mist() {
  const group = useRef<THREE.Group>(null);

  const texture = useMemo(
    () => createMistTexture(),
    []
  );

  const particles = useMemo<MistParticle[]>(
    () =>
      Array.from(
        { length: MIST_COUNT },
        (_, index) => ({
          position: new THREE.Vector3(
            THREE.MathUtils.randFloat(-9, 9),
            THREE.MathUtils.randFloat(0.15, 2.8),
            THREE.MathUtils.randFloat(-34, 7)
          ),

          scale: THREE.MathUtils.randFloat(
            2.5,
            5.5
          ),

          speed: THREE.MathUtils.randFloat(
            0.015,
            0.035
          ),

          drift: THREE.MathUtils.randFloat(
            0.15,
            0.35
          ),

          phase: index * 1.37,
        })
      ),
    []
  );

  useFrame(({ clock }) => {
    if (!group.current) {
      return;
    }

    const time = clock.elapsedTime;

    group.current.children.forEach(
      (child, index) => {
        const particle =
          particles[index];

        if (!particle) {
          return;
        }

        child.position.x =
          particle.position.x +
          Math.sin(
            time * particle.speed +
              particle.phase
          ) *
            particle.drift;

        child.position.y =
          particle.position.y +
          Math.sin(
            time * 0.08 +
              particle.phase
          ) *
            0.12;

        /*
         * Very slow forward/backward movement.
         */
        child.position.z =
          particle.position.z +
          Math.cos(
            time * 0.055 +
              particle.phase
          ) *
            0.35;

        /*
         * Extremely subtle breathing.
         */
        const breathing =
          1 +
          Math.sin(
            time * 0.12 +
              particle.phase
          ) *
            0.08;

        child.scale.set(
          particle.scale * breathing,
          particle.scale * 0.45 * breathing,
          1
        );
      }
    );
  });

  return (
    <group ref={group}>
      {particles.map(
        (particle, index) => (
          <sprite
            key={index}
            position={particle.position}
            scale={[
              particle.scale,
              particle.scale * 0.45,
              1,
            ]}
          >
            <spriteMaterial
              map={texture}
              color="#b8b0a4"
              transparent
              opacity={0.28}
              depthWrite={false}
              depthTest
              blending={THREE.NormalBlending}
              toneMapped={false}
            />
          </sprite>
        )
      )}
    </group>
  );
}