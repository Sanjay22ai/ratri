import {
  useFrame,
  useThree,
} from "@react-three/fiber";

import { useRef } from "react";
import * as THREE from "three";

export default function MoonLight() {
  const { pointer } = useThree();

  const light =
    useRef<THREE.DirectionalLight>(null);

  useFrame(() => {
    if (!light.current) {
      return;
    }

    /*
     * Very subtle interactive variation.
     *
     * The moon itself remains fixed.
     * Only the direction of the environmental light
     * responds slightly to pointer movement.
     */

    const targetX =
      -10 + pointer.x * 3;

    const targetY =
      18 + pointer.y * 2;

    light.current.position.x +=
      (targetX -
        light.current.position.x) *
      0.02;

    light.current.position.y +=
      (targetY -
        light.current.position.y) *
      0.02;
  });

  return (
    <directionalLight
      ref={light}
      color="#9daac7"
      intensity={0.55}
      position={[-10, 18, 12]}
    />
  );
}