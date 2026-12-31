
import React, { useState, Suspense } from "react";
import { useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Float,
  OrbitControls,
  Stars,
  Text
} from "@react-three/drei";

import ShoePlatform from "./ShoePlatform";
import FloatingPanel from "./FloatingPanel";
import { shoes } from "../data/shoes";
import ShoeSelector from "./ShoeSelector";
import PreferencePanel from "./PreferencePanel";
import { getRecommendations } from "../services/recommendation";
import RecommendationShowroom from "./RecommendationShowroom";
import IntroScene, { CameraReset } from "./IntroScene";

function getRecommendedModelPath(shoe) {
  const name = (shoe?.name || "").toLowerCase();

  if (name.includes("jordan")) return "/models/air-jordan.glb";
  if (name.includes("force")) return "/models/air-force.glb";
  if (name.includes("max")) return "/models/air-max.glb";
  if (name.includes("dunk")) return "/models/nike-dunk.glb";

  return "/models/air-jordan.glb";
}

export default function Showroom() {
  const [showIntro, setShowIntro] = useState(
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const [selectedShoeId, setSelectedShoeId] = useState("jordan");
  const [recommendations, setRecommendations] = useState([]);
  const [selectedRecommendationIndex, setSelectedRecommendationIndex] =
    useState(0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [showCollection, setShowCollection] = useState(true);
  const [showAIStylist, setShowAIStylist] = useState(true);

  useEffect(() => {
    if (!showIntro) return;

    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 5800);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowIntro(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showIntro]);

  const selectedShoe =
    shoes.find((shoe) => shoe.id === selectedShoeId) || shoes[0];

  const recommendedShoe =
    recommendations[selectedRecommendationIndex];

  const activeModelPath = recommendedShoe
    ? getRecommendedModelPath(recommendedShoe)
    : selectedShoe.modelPath;

  // Manual shoe selection
  const handleSelectShoe = (id) => {
    setSelectedShoeId(id);
    setRecommendations([]);
    setSelectedRecommendationIndex(0);
  };

  // Explore: move to the next shoe
  const handleExplore = () => {
    const currentIndex = shoes.findIndex(
      (shoe) => shoe.id === selectedShoeId
    );

    const nextIndex = (currentIndex + 1) % shoes.length;

    handleSelectShoe(shoes[nextIndex].id);
  };

  // Collection: show or hide the shoe selector
  const handleCollection = () => {
    setShowCollection((previous) => !previous);
  };

  // AI Stylist: show or hide preference panel
  const handleAIStylist = () => {
    setShowAIStylist((previous) => !previous);
  };

  // AI recommendation
  const handleRecommend = async (preferences) => {
    setLoading(true);
    setError("");
    setRecommendations([]);
    setSelectedRecommendationIndex(0);

    try {
      const results = await getRecommendations(preferences);

      setRecommendations(results);

      if (!results.length) {
        setError("No matching shoes found. Try different preferences.");
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "Unable to get recommendations.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="showroom-scene">
      <Canvas
        camera={{ position: [0, 2, 10], fov: 50 }}
        gl={{ antialias: true }}
      >
        {showIntro ? (
          <IntroScene />
        ) : (
          <>
            <CameraReset />

            <color attach="background" args={["#050609"]} />

            <Stars radius={80} depth={40} count={1800} factor={3} fade />

            <ambientLight intensity={0.8} />
            <directionalLight position={[5, 8, 5]} intensity={2} />

            <pointLight
              position={[-4, 2, 3]}
              color="#b5ff00"
              intensity={35}
            />

            <Float speed={1} floatIntensity={0.15}>
              <Text
                position={[0, 3.2, 0]}
                fontSize={0.65}
                color="#b5ff00"
                anchorX="center"
                anchorY="middle"
              >
                SOLE AI
              </Text>
            </Float>

            <Text
              position={[0, 2.65, 0]}
              fontSize={0.16}
              color="white"
              anchorX="center"
            >
              ENTER THE FUTURE OF SNEAKER SHOPPING
            </Text>

            <Suspense fallback={null}>
              <ShoePlatform
                key={activeModelPath}
                modelPath={activeModelPath}
              />
            </Suspense>

            {showCollection && (
              <ShoeSelector
                selectedShoeId={selectedShoeId}
                onSelect={handleSelectShoe}
              />
            )}

            {showAIStylist && (
              <PreferencePanel
                onRecommend={handleRecommend}
                recommendations={recommendations}
                loading={loading}
                error={error}
              />
            )}

            <FloatingPanel
              title="EXPLORE"
              subtitle="Discover sneakers"
              position={[-3.4, 1.1, 0]}
              onClick={handleExplore}
            />

            <FloatingPanel
              title="COLLECTION"
              subtitle="Browse shoe models"
              position={[3.4, 1.1, 0]}
              onClick={handleCollection}
            />

            <FloatingPanel
              title="AI STYLIST"
              subtitle="Find your perfect shoe"
              position={[5.2, -0.4, 2]}
              onClick={handleAIStylist}
            />

            <mesh
              rotation={[-Math.PI / 2, 0, 0]}
              position={[0, -1.5, 0]}
            >
              <planeGeometry args={[200, 200]} />
              <meshStandardMaterial
                color="#090b0d"
                roughness={0.8}
              />
            </mesh>

            <OrbitControls
              enableZoom
              enablePan={false}
              minDistance={5}
              maxDistance={15}
              maxPolarAngle={Math.PI / 2}
            />
          </>
        )}
      </Canvas>

      {showIntro && (
        <div className="intro-overlay">
          <div className="intro-brand">
            SOLE AI
            <span>STEP INTO THE FUTURE</span>
          </div>

          <button
            className="skip-intro"
            onClick={() => setShowIntro(false)}
          >
            SKIP INTRO →
          </button>
        </div>
      )}

      <section
        className="recommendation-panel"
        aria-live="polite"
        aria-busy={loading}
      >
        {loading && <p>Finding your perfect shoes...</p>}

        {error && <p className="error">{error}</p>}

        <RecommendationShowroom
          recommendations={recommendations}
          selectedIndex={selectedRecommendationIndex}
          onSelect={setSelectedRecommendationIndex}
        />
      </section>
    </div>
  );
}
