import { useMemo } from "react";
import * as THREE from "three";

import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

import AncientStoneMaterial from "../materials/AncientStoneMaterial";
import { RATRI_COLORS } from "../../visual/constants";

type Props = {
  position?: [number, number, number];
  scale?: number;
  rotation?: [number, number, number];
};

function StoneBlock({
  position,
  scale,
  rotation = [0, 0, 0],
}: {
  position: [number, number, number];
  scale: [number, number, number];
  rotation?: [number, number, number];
}) {
  const geometry = useMemo(
    () =>
      new RoundedBoxGeometry(
        scale[0],
        scale[1],
        scale[2],
        4,
        0.08
      ),
    [scale]
  );

  return (
    <mesh
      position={position}
      rotation={rotation}
      geometry={geometry}
      castShadow
      receiveShadow
    >
      <AncientStoneMaterial />
    </mesh>
  );
}

function Band({
  y,
  width,
  depth,
  height,
}: {
  y: number;
  width: number;
  depth: number;
  height: number;
}) {
  return (
    <mesh
      position={[0, y, 0]}
      castShadow
      receiveShadow
    >
      <boxGeometry
        args={[
          width,
          height,
          depth,
        ]}
      />

      <meshStandardMaterial
        color={RATRI_COLORS.stone.light}
        roughness={0.94}
        metalness={0.01}
      />
    </mesh>
  );
}

function ReliefMotif({
  y,
  side,
}: {
  y: number;
  side: number;
}) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();

    shape.moveTo(-0.18, -0.22);
    shape.lineTo(0.18, -0.22);
    shape.lineTo(0.26, 0);
    shape.lineTo(0.18, 0.22);
    shape.lineTo(-0.18, 0.22);
    shape.lineTo(-0.26, 0);
    shape.closePath();

    return new THREE.ExtrudeGeometry(
      shape,
      {
        depth: 0.06,
        bevelEnabled: true,
        bevelSegments: 2,
        bevelSize: 0.015,
        bevelThickness: 0.015,
      }
    );
  }, []);

  return (
    <mesh
      position={[
        side * 0.59,
        y,
        0,
      ]}
      rotation={[
        0,
        side < 0
          ? -Math.PI / 2
          : Math.PI / 2,
        0,
      ]}
      geometry={geometry}
      castShadow
    >
      <meshStandardMaterial
        color={RATRI_COLORS.stone.mid}
        roughness={0.96}
        metalness={0}
      />
    </mesh>
  );
}

export default function StonePillar({
  position = [0, 0, 0],
  scale = 1,
  rotation = [0, 0, 0],
}: Props) {
  const shaftGeometry = useMemo(
    () =>
      new RoundedBoxGeometry(
        1.12,
        4.0,
        1.12,
        6,
        0.11
      ),
    []
  );

  const baseGeometry = useMemo(
    () =>
      new RoundedBoxGeometry(
        1.75,
        0.48,
        1.75,
        6,
        0.09
      ),
    []
  );

  const plinthGeometry = useMemo(
    () =>
      new RoundedBoxGeometry(
        1.45,
        0.34,
        1.45,
        6,
        0.07
      ),
    []
  );

  const capitalGeometry = useMemo(
    () =>
      new RoundedBoxGeometry(
        1.75,
        0.48,
        1.75,
        6,
        0.09
      ),
    []
  );

  const bracketGeometry = useMemo(
    () =>
      new RoundedBoxGeometry(
        1.42,
        0.42,
        1.42,
        5,
        0.07
      ),
    []
  );

  return (
    <group
      position={position}
      rotation={rotation}
      scale={scale}
    >
      {/* =========================
          FOUNDATION
      ========================== */}

      <mesh
        geometry={baseGeometry}
        position={[0, 0.24, 0]}
        castShadow
        receiveShadow
      >
        <AncientStoneMaterial />
      </mesh>

      <mesh
        geometry={plinthGeometry}
        position={[0, 0.65, 0]}
        castShadow
        receiveShadow
      >
        <AncientStoneMaterial />
      </mesh>

      <Band
        y={0.84}
        width={1.32}
        depth={1.32}
        height={0.12}
      />

      {/* =========================
          SHAFT
      ========================== */}

      <mesh
        geometry={shaftGeometry}
        position={[0, 2.85, 0]}
        castShadow
        receiveShadow
      >
        <AncientStoneMaterial />
      </mesh>

      {/* Shaft transition bands */}

      <Band
        y={1.12}
        width={1.27}
        depth={1.27}
        height={0.14}
      />

      <Band
        y={4.57}
        width={1.28}
        depth={1.28}
        height={0.14}
      />

      {/* =========================
          RELIEF MOTIFS
      ========================== */}

      {[1.75, 2.65, 3.55].map(
        (y) => (
          <group key={y}>
            <ReliefMotif
              y={y}
              side={-1}
            />

            <ReliefMotif
              y={y}
              side={1}
            />
          </group>
        )
      )}

      {/* =========================
          CAPITAL
      ========================== */}

      <mesh
        geometry={capitalGeometry}
        position={[0, 4.92, 0]}
        castShadow
        receiveShadow
      >
        <AncientStoneMaterial />
      </mesh>

      <Band
        y={5.19}
        width={1.45}
        depth={1.45}
        height={0.14}
      />

      <mesh
        geometry={bracketGeometry}
        position={[0, 5.48, 0]}
        castShadow
        receiveShadow
      >
        <AncientStoneMaterial />
      </mesh>

      {/* Upper transition */}
      <mesh
        geometry={plinthGeometry}
        position={[0, 5.86, 0]}
        scale={[0.86, 0.72, 0.86]}
        castShadow
        receiveShadow
      >
        <AncientStoneMaterial />
      </mesh>
    </group>
  );
}