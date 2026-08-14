import * as THREE from "three";

const STONE = "#29231f";
const STONE_LIGHT = "#40362e";
const DEEP_STONE = "#171311";
const COPPER = "#8f5a36";

function Block({
  position,
  scale,
  color = STONE,
}: {
  position: [number, number, number];
  scale: [number, number, number];
  color?: string;
}) {
  return (
    <mesh position={position}>
      <boxGeometry args={scale} />
      <meshStandardMaterial
        color={color}
        roughness={0.92}
        metalness={0.03}
      />
    </mesh>
  );
}

function Pillar({
  x,
  z,
}: {
  x: number;
  z: number;
}) {
  return (
    <group position={[x, 0, z]}>
      <Block
        position={[0, 1.4, 0]}
        scale={[1.1, 2.8, 1.1]}
        color={STONE_LIGHT}
      />

      <mesh position={[0, 3, 0]}>
        <cylinderGeometry args={[0.82, 0.95, 0.35, 8]} />
        <meshStandardMaterial
          color={STONE}
          roughness={0.95}
        />
      </mesh>

      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.8, 1.0, 0.24, 8]} />
        <meshStandardMaterial
          color={DEEP_STONE}
          roughness={0.95}
        />
      </mesh>
    </group>
  );
}

export default function TempleGate() {
  const tiers = [];

  for (let i = 0; i < 7; i++) {
    const width = 10 - i * 1.15;
    const height = 1.25 - i * 0.06;
    const y = 5.4 + i * 1.05;

    tiers.push(
      <group key={i}>
        <Block
          position={[0, y, -4]}
          scale={[width, height, 2.4]}
          color={i % 2 === 0 ? STONE : STONE_LIGHT}
        />

        <Block
          position={[0, y + height * 0.52, -4]}
          scale={[width + 0.15, 0.08, 2.55]}
          color={COPPER}
        />
      </group>
    );
  }

  return (
    <group>
      {/* Main monumental gate */}
      {tiers}

      {/* Gate opening */}
      <Pillar x={-4.1} z={-2.7} />
      <Pillar x={4.1} z={-2.7} />

      {/* Deep interior */}
      <Block
        position={[0, 3.8, -4.2]}
        scale={[5.8, 7.2, 1.2]}
        color={DEEP_STONE}
      />

      {/* Central entrance void */}
      <mesh position={[0, 2.6, -3.5]}>
        <boxGeometry args={[4.8, 5.3, 1]} />
        <meshBasicMaterial color="#050303" />
      </mesh>

      {/* Side architectural wings */}
      <Block
        position={[-7, 2.1, -3.5]}
        scale={[2.4, 4.2, 2.6]}
      />

      <Block
        position={[7, 2.1, -3.5]}
        scale={[2.4, 4.2, 2.6]}
      />

      {/* Small finials */}
      {[-4.1, 4.1].map((x) => (
        <mesh
          key={x}
          position={[x, 3.7, -2.7]}
        >
          <coneGeometry args={[0.55, 1.3, 6]} />
          <meshStandardMaterial
            color={COPPER}
            roughness={0.55}
            metalness={0.15}
          />
        </mesh>
      ))}
    </group>
  );
}