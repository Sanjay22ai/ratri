import { useMemo } from "react";
import { createSeededRandom } from "../../utils/seededRandom";
import { RATRI_COLORS } from "../../visual/constants";

type StoneTileProps = {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
};

function StoneTile({
  position,
  rotation,
  scale,
}: StoneTileProps) {
  return (
    <mesh
      position={position}
      rotation={rotation}
      scale={scale}
      receiveShadow
      castShadow
    >
      <boxGeometry args={[1, 0.12, 1]} />

      <meshStandardMaterial
        color={RATRI_COLORS.stone.dark}
        roughness={0.98}
        metalness={0}
      />
    </mesh>
  );
}

type TileData = {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
};

export default function StonePath() {
  const tiles = useMemo<TileData[]>(() => {
    const random = createSeededRandom(
      0x52415452
    );

    const generated: TileData[] = [];

    for (let row = 0; row < 35; row++) {
      const z = 7 - row * 1.45;

      for (
        let column = -1;
        column <= 1;
        column++
      ) {
        const baseX = column * 1.72;

        const x =
          baseX +
          Math.sin(row * 0.65) * 0.12 +
          (random() - 0.5) * 0.16;

        const scaleX =
          1.45 + random() * 0.3;

        const scaleZ =
          1.15 + random() * 0.25;

        generated.push({
          position: [
            x,
            0.07,
            z,
          ],

          rotation: [
            0,
            (random() - 0.5) * 0.05,
            (random() - 0.5) * 0.035,
          ],

          scale: [
            scaleX,
            1,
            scaleZ,
          ],
        });
      }
    }

    return generated;
  }, []);

  return (
    <group>
      {tiles.map((tile, index) => (
        <StoneTile
          key={index}
          {...tile}
        />
      ))}

      {/* Left border */}
      <mesh
        position={[-3.15, -0.01, -18]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[0.6, 55]} />

        <meshStandardMaterial
          color={RATRI_COLORS.stone.deep}
          roughness={1}
        />
      </mesh>

      {/* Right border */}
      <mesh
        position={[3.15, -0.01, -18]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[0.6, 55]} />

        <meshStandardMaterial
          color={RATRI_COLORS.stone.deep}
          roughness={1}
        />
      </mesh>
    </group>
  );
}