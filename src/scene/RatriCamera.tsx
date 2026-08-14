import {
  useFrame,
  useThree,
} from "@react-three/fiber";

import {
  RefObject,
  useRef,
} from "react";

import * as THREE from "three";

type Props = {
  progressRef: RefObject<number>;
};

export default function RatriCamera({
  progressRef,
}: Props) {
  const { camera } = useThree();

  const smoothed = useRef(0);

  const currentPosition = useRef(
    new THREE.Vector3()
  );

  const targetPosition = useRef(
    new THREE.Vector3()
  );

  const currentLook = useRef(
    new THREE.Vector3()
  );

  const targetLook = useRef(
    new THREE.Vector3()
  );

  useFrame(() => {
    /*
     * Read the latest scroll value directly
     * from the ref.
     *
     * This avoids making the React component tree
     * participate in every scroll update.
     */
    const progress =
      progressRef.current;

    /*
     * Preserve the existing camera smoothing.
     */
    smoothed.current +=
      (
        progress -
        smoothed.current
      ) * 0.025;

    const t =
      THREE.MathUtils.clamp(
        smoothed.current,
        0,
        1
      );

    /*
     * --------------------------------
     * CAMERA POSITION
     * --------------------------------
     *
     * Existing path preserved:
     *
     * t = 0
     * z = 20
     *
     * t = 1
     * z = 5.5
     */

    const z =
      THREE.MathUtils.lerp(
        20,
        5.5,
        t
      );

    const y =
      THREE.MathUtils.lerp(
        3.6,
        2.7,
        t
      );

    targetPosition.current.set(
      Math.sin(
        t * Math.PI
      ) * 0.7,
      y,
      z
    );

    currentPosition.current.lerp(
      targetPosition.current,
      0.045
    );

    camera.position.copy(
      currentPosition.current
    );

    /*
     * --------------------------------
     * CAMERA LOOK TARGET
     * --------------------------------
     */

    const lookZ =
      THREE.MathUtils.lerp(
        0,
        -3.5,
        t
      );

    const lookY =
      THREE.MathUtils.lerp(
        2.8,
        3.4,
        t
      );

    targetLook.current.set(
      0,
      lookY,
      lookZ
    );

    currentLook.current.lerp(
      targetLook.current,
      0.08
    );

    camera.lookAt(
      currentLook.current
    );
  });

  return null;
}