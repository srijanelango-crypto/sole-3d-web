
import { useState } from "react";
import { Float, RoundedBox, Text } from "@react-three/drei";

export default function FloatingPanel({
  title,
  subtitle,
  position,
  onClick
}) {
  const [hovered, setHovered] = useState(false);

  const handleClick = (event) => {
    event.stopPropagation();
    console.log(title + " button clicked!");
    if (onClick) onClick();
  };

  return (
    <Float speed={1.2} floatIntensity={0.25} rotationIntensity={0.05}>
      <group position={position}>

        <RoundedBox
          args={[2.3, 1, 0.12]}
          radius={0.12}
          smoothness={4}
          onClick={handleClick}
          onPointerOver={(event) => {
            event.stopPropagation();
            setHovered(true);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = "auto";
          }}
        >
          <meshStandardMaterial
            color={hovered ? "#526900" : "#202528"}
            metalness={0.6}
            roughness={0.3}
            emissive="#b5ff00"
            emissiveIntensity={hovered ? 0.5 : 0.05}
          />
        </RoundedBox>

        <Text
          position={[0, 0.15, 0.08]}
          fontSize={0.19}
          color="#b5ff00"
          anchorX="center"
          raycast={() => null}
        >
          {title}
        </Text>

        <Text
          position={[0, -0.18, 0.08]}
          fontSize={0.105}
          color="white"
          anchorX="center"
          raycast={() => null}
        >
          {subtitle}
        </Text>

      </group>
    </Float>
  );
}
