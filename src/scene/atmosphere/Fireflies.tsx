import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import {
  createSeededRandom,
  randomRange,
} from "../../utils/seededRandom";
import { RATRI_COLORS } from "../../visual/constants";

const COUNT = 90;

type FireflyData = {
  x: number;
  y: number;
  z: number;
  phase: number;
  speed: number;
  amplitude: number;
};

export default function Fireflies() {
  const points = useRef<THREE.Points>(null);

  const fireflies = useMemo<FireflyData[]>(() => {
    const random = createSeededRandom(
      0xf17ef1e
    );

    return Array.from(
      { length: COUNT },
      () => ({
        x: randomRange(random, -8, 8),
        y: randomRange(random, 0.3, 5),
        z: randomRange(random, -28, 10),

        phase: randomRange(
          random,
          0,
          Math.PI * 2
        ),

        speed: randomRange(
          random,
          0.45,
          1.1
        ),

        amplitude: randomRange(
          random,
          0.4,
          1.2
        ),
      })
    );
  }, []);

  const positions = useMemo(() => {
    const data = new Float32Array(
      COUNT * 3
    );

    fireflies.forEach(
      (firefly, index) => {
        data[index * 3] =
          firefly.x;

        data[index * 3 + 1] =
          firefly.y;

        data[index * 3 + 2] =
          firefly.z;
      }
    );

    return data;
  }, [fireflies]);

  useFrame(({ clock }) => {
    if (!points.current) {
      return;
    }

    const time =
      clock.elapsedTime;

    const positionAttribute =
      points.current.geometry.attributes
        .position as THREE.BufferAttribute;

    fireflies.forEach(
      (firefly, index) => {
        const phase =
          firefly.phase;

        const speed =
          firefly.speed;

        const amplitude =
          firefly.amplitude;

        const x =
          firefly.x +
          Math.sin(
            time * speed * 0.45 +
              phase
          ) *
            amplitude *
            0.12;

        const y =
          firefly.y +
          Math.sin(
            time * speed +
              phase
          ) *
            amplitude *
            0.08;

        const z =
          firefly.z +
          Math.cos(
            time * speed * 0.35 +
              phase
          ) *
            amplitude *
            0.1;

        positionAttribute.setXYZ(
          index,
          x,
          y,
          z
        );
      }
    );

    positionAttribute.needsUpdate =
      true;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color={RATRI_COLORS.fire.flame}
        size={0.045}
        transparent
        opacity={0.6}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}