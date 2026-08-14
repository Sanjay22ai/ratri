import { useMemo } from "react";
import * as THREE from "three";

type StoneMaps = {
  colorMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
};

function createNoise(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  scale: number,
  intensity: number
) {
  const image = ctx.createImageData(width, height);
  const data = image.data;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const nx = x / scale;
      const ny = y / scale;

      const value =
        Math.sin(nx * 1.7) *
          Math.cos(ny * 1.31) *
          0.5 +
        Math.sin(nx * 4.7 + ny * 2.3) *
          0.25 +
        Math.sin(nx * 11.0 - ny * 7.0) *
          0.12;

      const normalized =
        Math.min(
          1,
          Math.max(
            0,
            0.5 + value * intensity
          )
        );

      const index =
        (y * width + x) * 4;

      const value255 =
        Math.floor(normalized * 255);

      data[index] = value255;
      data[index + 1] = value255;
      data[index + 2] = value255;
      data[index + 3] = 255;
    }
  }

  ctx.putImageData(image, 0, 0);
}

function createStoneMaps(): StoneMaps {
  const width = 512;
  const height = 512;

  /*
   * Base colour
   */
  const colorCanvas =
    document.createElement("canvas");

  colorCanvas.width = width;
  colorCanvas.height = height;

  const colorCtx =
    colorCanvas.getContext("2d")!;

  const colorImage =
    colorCtx.createImageData(
      width,
      height
    );

  /*
   * Roughness
   */
  const roughCanvas =
    document.createElement("canvas");

  roughCanvas.width = width;
  roughCanvas.height = height;

  const roughCtx =
    roughCanvas.getContext("2d")!;

  createNoise(
    roughCtx,
    width,
    height,
    90,
    0.55
  );

  /*
   * Bump / height
   */
  const bumpCanvas =
    document.createElement("canvas");

  bumpCanvas.width = width;
  bumpCanvas.height = height;

  const bumpCtx =
    bumpCanvas.getContext("2d")!;

  createNoise(
    bumpCtx,
    width,
    height,
    42,
    0.72
  );

  /*
   * Multi-scale stone colour.
   */
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index =
        (y * width + x) * 4;

      const large =
        Math.sin(x * 0.012) *
        Math.cos(y * 0.009);

      const medium =
        Math.sin(x * 0.047 + y * 0.023);

      const fine =
        Math.sin(x * 0.19 - y * 0.13);

      const variation =
        large * 12 +
        medium * 7 +
        fine * 3;

      /*
       * Granite / aged stone palette.
       */
      const r =
        Math.max(
          20,
          Math.min(
            85,
            54 + variation
          )
        );

      const g =
        Math.max(
          18,
          Math.min(
            78,
            48 + variation * 0.82
          )
        );

      const b =
        Math.max(
          15,
          Math.min(
            68,
            40 + variation * 0.65
          )
        );

      colorImage.data[index] =
        r;

      colorImage.data[index + 1] =
        g;

      colorImage.data[index + 2] =
        b;

      colorImage.data[index + 3] =
        255;
    }
  }

  colorCtx.putImageData(
    colorImage,
    0,
    0
  );

  const colorMap =
    new THREE.CanvasTexture(
      colorCanvas
    );

  const roughnessMap =
    new THREE.CanvasTexture(
      roughCanvas
    );

  const bumpMap =
    new THREE.CanvasTexture(
      bumpCanvas
    );

  colorMap.wrapS =
    THREE.RepeatWrapping;

  colorMap.wrapT =
    THREE.RepeatWrapping;

  roughnessMap.wrapS =
    THREE.RepeatWrapping;

  roughnessMap.wrapT =
    THREE.RepeatWrapping;

  bumpMap.wrapS =
    THREE.RepeatWrapping;

  bumpMap.wrapT =
    THREE.RepeatWrapping;

  colorMap.colorSpace =
    THREE.SRGBColorSpace;

  colorMap.anisotropy = 4;

  roughnessMap.anisotropy = 4;

  bumpMap.anisotropy = 4;

  return {
    colorMap,
    roughnessMap,
    bumpMap,
  };
}

export default function AncientStoneMaterial() {
  const maps = useMemo(
    () => createStoneMaps(),
    []
  );

  return (
    <meshStandardMaterial
      map={maps.colorMap}
      roughness={0.92}
      roughnessMap={maps.roughnessMap}
      bumpMap={maps.bumpMap}
      bumpScale={0.075}
      metalness={0.02}
    />
  );
}