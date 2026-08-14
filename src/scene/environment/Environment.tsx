import * as THREE from "three";

export default function Environment() {
  return (
    <group>
      {/* Far horizon */}
      <mesh position={[0, 4, -38]}>
        <planeGeometry args={[100, 35]} />
        <meshBasicMaterial
          color="#070606"
          transparent
          opacity={0.8}
          depthWrite={false}
        />
      </mesh>

      {/* Left architectural mass */}
      <mesh position={[-13, 5, -18]}>
        <boxGeometry args={[8, 12, 14]} />

        <meshStandardMaterial
          color="#100d0c"
          roughness={1}
        />
      </mesh>

      {/* Right architectural mass */}
      <mesh position={[13, 5, -18]}>
        <boxGeometry args={[8, 12, 14]} />

        <meshStandardMaterial
          color="#100d0c"
          roughness={1}
        />
      </mesh>

      {/* Distant courtyard */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.01, -24]}
      >
        <planeGeometry args={[35, 30]} />

        <meshStandardMaterial
          color="#12100e"
          roughness={1}
        />
      </mesh>

      {/* Low moonlit horizon */}
      <mesh position={[0, 1.2, -34]}>
        <boxGeometry args={[70, 2.5, 1]} />

        <meshStandardMaterial
          color="#191512"
          roughness={1}
        />
      </mesh>

      {/* Subtle horizon light */}
      <pointLight
        color="#6c6254"
        intensity={0.35}
        distance={35}
        decay={2}
        position={[0, 4, -28]}
      />
    </group>
  );
}