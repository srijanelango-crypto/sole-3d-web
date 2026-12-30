import React, { Suspense } from "react";

import { Canvas } from "@react-three/fiber";

import {
  OrbitControls,
  useGLTF,
  Environment,
  Center,
  ContactShadows,
  Html
} from "@react-three/drei";

// Component to load the 3D shoe
function ShoeModel({ modelPath }) {

  const { scene } = useGLTF(modelPath);

  return (
    <Center>
      <primitive
        object={scene}
        scale={2}
      />
    </Center>
  );
}

// Loading message
function Loader() {
  return (
    <Html center>
      <div style={{ color: "white" }}>
        Loading 3D Shoe...
      </div>
    </Html>
  );
}

// Main 3D viewer
function ShoeViewer({ modelPath }) {

  return (
    <div style={{
      width: "100%",
      height: "450px"
    }}>

      <Canvas
        camera={{
          position: [0, 1.5, 5],
          fov: 45
        }}
      >

        <ambientLight intensity={1.5} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={2}
        />

        <Suspense fallback={<Loader />}>

          <ShoeModel modelPath={modelPath} />

          <Environment preset="studio" />

          <ContactShadows
            position={[0, -1, 0]}
            opacity={0.4}
            scale={10}
          />

        </Suspense>

        <OrbitControls
          enableZoom={true}
          enableRotate={true}
          enablePan={false}
        />

      </Canvas>

    </div>
  );
}

export default ShoeViewer;
