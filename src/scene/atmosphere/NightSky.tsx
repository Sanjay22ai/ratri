import { useMemo } from "react";
import * as THREE from "three";

import {
  createSeededRandom,
  randomRange,
} from "../../utils/seededRandom";

import { RATRI_COLORS } from "../../visual/constants";

const STAR_COUNT = 1800;

export default function NightSky() {
  const geometry =
    useMemo(() => {
      const random =
        createSeededRandom(
          0x53544152
        );

      const positions =
        new Float32Array(
          STAR_COUNT * 3
        );

      const sizes =
        new Float32Array(
          STAR_COUNT
        );

      for (
        let i = 0;
        i < STAR_COUNT;
        i++
      ) {
        const radius =
          randomRange(
            random,
            35,
            90
          );

        const theta =
          random() *
          Math.PI *
          2;

        const phi =
          Math.acos(
            randomRange(
              random,
              -1,
              1
            )
          );

        positions[i * 3] =
          Math.sin(phi) *
          Math.cos(theta) *
          radius;

        positions[i * 3 + 1] =
          Math.cos(phi) *
            radius *
            0.55 +
          18;

        positions[i * 3 + 2] =
          Math.sin(phi) *
          Math.sin(theta) *
          radius;

        sizes[i] =
          randomRange(
            random,
            0.45,
            1.8
          );
      }

      const geometry =
        new THREE.BufferGeometry();

      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(
          positions,
          3
        )
      );

      geometry.setAttribute(
        "aSize",
        new THREE.BufferAttribute(
          sizes,
          1
        )
      );

      return geometry;
    }, []);

  const material =
    useMemo(
      () =>
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,

          uniforms: {
            uColor: {
              value: new THREE.Color(
                RATRI_COLORS.stars
              ),
            },

            uPixelRatio: {
              value: Math.min(
                window.devicePixelRatio,
                2
              ),
            },
          },

          vertexShader: `
            attribute float aSize;

            uniform float uPixelRatio;

            varying float vSize;

            void main() {
              vec4 mvPosition =
                modelViewMatrix *
                vec4(position, 1.0);

              vSize = aSize;

              gl_PointSize =
                aSize *
                uPixelRatio *
                (180.0 / -mvPosition.z);

              gl_Position =
                projectionMatrix *
                mvPosition;
            }
          `,

          fragmentShader: `
            uniform vec3 uColor;

            varying float vSize;

            void main() {
              vec2 uv =
                gl_PointCoord -
                vec2(0.5);

              float distanceFromCenter =
                length(uv);

              float alpha =
                1.0 -
                smoothstep(
                  0.15,
                  0.5,
                  distanceFromCenter
                );

              alpha *=
                smoothstep(
                  0.0,
                  1.0,
                  vSize
                );

              if (alpha < 0.01) {
                discard;
              }

              gl_FragColor =
                vec4(
                  uColor,
                  alpha * 0.72
                );
            }
          `,
        }),
      []
    );

  return (
    <points
      geometry={geometry}
      material={material}
    />
  );
}