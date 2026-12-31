import React from "react";
import { Text } from "@react-three/drei";
import { shoes } from "../data/shoes";

export default function ShoeSelector({
  selectedShoeId,
  onSelect
}) {
  return (
    <group position={[0, -1.2, 3.5]}>
      {shoes.map((shoe, index) => {
        const x = (index - 1.5) * 2.2;
        const selected = selectedShoeId === shoe.id;

        return (
          <group
            key={shoe.id}
            position={[x, 0, 0]}
            onClick={() => onSelect(shoe.id)}
          >
            <mesh>
              <boxGeometry args={[1.8, 0.55, 0.12]} />
              <meshStandardMaterial
                color={selected ? "#b5ff00" : "#252525"}
                emissive={selected ? "#557700" : "#000000"}
                emissiveIntensity={selected ? 0.6 : 0}
              />
            </mesh>

            <Text
              position={[0, 0, 0.08]}
              fontSize={0.16}
              color={selected ? "#111111" : "white"}
              anchorX="center"
              anchorY="middle"
            >
              {shoe.name}
            </Text>
          </group>
        );
      })}
    </group>
  );
}
