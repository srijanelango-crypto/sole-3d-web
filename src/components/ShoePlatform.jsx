
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  Center,
  Float,
  useGLTF
} from "@react-three/drei";
import { Box3, Vector3 } from "three";

function RealShoe({ modelPath }) {
  const { scene } = useGLTF(modelPath);
  const shoeRef = useRef();

  const { shoe, normalizationScale, height } = useMemo(() => {
    const shoe = scene.clone(true);

    const size = new Box3()
      .setFromObject(shoe)
      .getSize(new Vector3());

    const largestDimension = Math.max(
      size.x,
      size.y,
      size.z
    );

    const normalizationScale =
      largestDimension > 0 ? 3 / largestDimension : 1;

    return {
      shoe,
      normalizationScale,
      height: size.y * normalizationScale
    };
  }, [scene]);

  // Smooth automatic rotation
  useFrame((state, delta) => {
    if (shoeRef.current) {
      shoeRef.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <Float
      speed={1.3}
      rotationIntensity={0.04}
      floatIntensity={0.15}
    >
      <Center position={[0, height / 2 + 0.01, 0]}>
        <group
          ref={shoeRef}
          scale={normalizationScale / 2}
          rotation={[0, -0.45, 0]}
        >
          <primitive object={shoe} scale={2} />
        </group>
      </Center>
    </Float>
  );
}

export default function ShoePlatform({
  modelPath = "/models/air-jordan.glb"
}) {
  return (
    <group position={[0, -0.7, 0]}>
      <RealShoe modelPath={modelPath} />

      {/* Premium display podium */}
      <mesh
        position={[0, -0.1, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <cylinderGeometry args={[2, 2, 0.18, 64]} />
        <meshStandardMaterial
          color="#171717"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Neon podium ring */}
      <mesh
        position={[0, 0.01, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[1.85, 0.025, 16, 100]} />
        <meshStandardMaterial
          color="#b5ff00"
          emissive="#b5ff00"
          emissiveIntensity={2}
        />
      </mesh>
    </group>
  );
}
