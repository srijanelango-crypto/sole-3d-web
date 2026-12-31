import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Stars, Text } from "@react-three/drei";
import { useEffect } from "react";

function CameraReset() {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(0, 2, 10);
    camera.lookAt(0, 0, 0);
  }, [camera]);

  return null;
}

export default function IntroScene() {
  const ringsRef = useRef([]);
  const coreRef = useRef();
  const startTime = useRef(null);

  useFrame((state) => {
    const { camera, clock } = state;

    if (startTime.current === null) {
      startTime.current = clock.elapsedTime;
    }

    const elapsed = clock.elapsedTime - startTime.current;
    const t = Math.min(elapsed / 5, 1);

    // Smooth cinematic camera movement
    const eased = 1 - Math.pow(1 - t, 3);

    camera.position.set(0, 0, 10 - eased * 80);
    camera.lookAt(0, 0, -80);

    // Animate tunnel rings
    ringsRef.current.forEach((ring, index) => {
      if (ring) {
        ring.rotation.z = index * 0.2 + elapsed * 0.6;
      }
    });

    // Rotate the glowing centre object
    if (coreRef.current) {
      coreRef.current.rotation.x = elapsed * 0.5;
      coreRef.current.rotation.y = elapsed * 0.8;
    }
  });

  return (
    <>
      <color attach="background" args={["#050609"]} />
      <fog attach="fog" args={["#050609", 10, 110]} />

      <ambientLight intensity={0.5} />

      <pointLight
        position={[0, 0, -40]}
        color="#b5ff00"
        intensity={80}
      />

      <Stars
        radius={100}
        depth={100}
        count={2500}
        factor={4}
        fade
        speed={1}
      />

      {/* Neon tunnel */}
      {Array.from({ length: 25 }).map((_, index) => (
        <mesh
          key={index}
          ref={(element) => {
            ringsRef.current[index] = element;
          }}
          position={[0, 0, -index * 3]}
        >
          <torusGeometry args={[5, 0.045, 12, 80]} />

          <meshStandardMaterial
            color="#b5ff00"
            emissive="#b5ff00"
            emissiveIntensity={2}
            metalness={0.6}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* Glowing centre object */}
      <mesh ref={coreRef} position={[0, 0, -80]}>
        <icosahedronGeometry args={[3, 2]} />

        <meshBasicMaterial
          color="#b5ff00"
          wireframe
        />
      </mesh>

      {/* SOLE AI title */}
      <Text
        position={[0, 1, -48]}
        fontSize={2.5}
        color="#b5ff00"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.04}
        outlineColor="#557700"
      >
        SOLE AI
      </Text>

      <Text
        position={[0, -1.2, -48]}
        fontSize={0.65}
        color="white"
        anchorX="center"
      >
        STEP INTO THE FUTURE
      </Text>
    </>
  );
}

export { CameraReset };
