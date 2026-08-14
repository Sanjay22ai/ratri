import StonePillar from "./StonePillar";

export default function Mandapa() {
  const pillars = [];

  for (let row = 0; row < 8; row++) {
    const z = 3 - row * 3.8;

    const leftRotation: [
      number,
      number,
      number
    ] = [
      0,
      0,
      Math.sin(row * 1.7) * 0.008,
    ];

    const rightRotation: [
      number,
      number,
      number
    ] = [
      0,
      0,
      -Math.sin(row * 1.4) * 0.008,
    ];

    pillars.push(
      <StonePillar
        key={`left-${row}`}
        position={[-5.4, 0, z]}
        rotation={leftRotation}
        scale={
          0.95 +
          Math.sin(row * 0.8) * 0.025
        }
      />
    );

    pillars.push(
      <StonePillar
        key={`right-${row}`}
        position={[5.4, 0, z]}
        rotation={rightRotation}
        scale={
          0.96 +
          Math.cos(row * 0.7) * 0.025
        }
      />
    );
  }

  return (
    <group>
      {pillars}

      {Array.from({ length: 8 }).map(
        (_, index) => {
          const z =
            3 - index * 3.8;

          return (
            <mesh
              key={`beam-${index}`}
              position={[0, 5.8, z]}
              castShadow
              receiveShadow
            >
              <boxGeometry
                args={[
                  12.2,
                  0.55,
                  1.5,
                ]}
              />

              <AncientStoneBeam />
            </mesh>
          );
        }
      )}
    </group>
  );
}

function AncientStoneBeam() {
  return (
    <meshStandardMaterial
      color="#302a24"
      roughness={0.94}
      metalness={0.01}
    />
  );
}