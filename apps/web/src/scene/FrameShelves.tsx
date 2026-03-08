import { Text, useTexture } from "@react-three/drei";
import { useMemo, useState } from "react";
import { type FrameProduct } from "../data/frameCatalog";

type FrameCardProps = {
  frame: FrameProduct;
  selected: boolean;
  position: [number, number, number];
  onSelectFrame: (frameId: string) => void;
};

function FrameCard({ frame, selected, position, onSelectFrame }: FrameCardProps) {
  const texture = useTexture(frame.image);
  const [hovered, setHovered] = useState(false);

  return (
    <group
      position={position}
      scale={hovered ? 1.05 : 1}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onClick={() => onSelectFrame(frame.id)}
    >
      <mesh>
        <boxGeometry args={[0.34, 0.22, 0.02]} />
        <meshStandardMaterial
          color={selected ? "#ffffff" : "#ededed"}
          roughness={0.25}
          metalness={0.15}
          emissive={selected ? "#8a8a8a" : "#111111"}
          emissiveIntensity={selected ? 0.3 : 0}
        />
      </mesh>
      <mesh position={[0, 0, 0.012]}>
        <planeGeometry args={[0.31, 0.19]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

type FrameShelvesProps = {
  categories: { id: string; label: string }[];
  frames: FrameProduct[];
  selectedFrameId: string;
  onSelectFrame: (frameId: string) => void;
};

export function FrameShelves({
  categories,
  frames,
  selectedFrameId,
  onSelectFrame,
}: FrameShelvesProps) {
  const grouped = useMemo(() => {
    return categories.map((category, categoryIndex) => {
      const items = frames.filter((item) => item.category === category.id);
      return { category, items, categoryIndex };
    });
  }, [categories, frames]);

  return (
    <group>
      {grouped.map(({ category, items, categoryIndex }) => {
        const shelfY = 1.45;
        const shelfZ = -3.55 + categoryIndex * 2.35;

        return (
          <group key={category.id}>
            <mesh position={[0, shelfY - 0.16, shelfZ]} receiveShadow>
              <boxGeometry args={[7, 0.08, 0.65]} />
              <meshStandardMaterial color="#e8e8e8" roughness={0.58} metalness={0.08} />
            </mesh>

            <Text
              position={[3.65, shelfY + 0.14, shelfZ + 0.03]}
              rotation={[0, -Math.PI / 2, 0]}
              color="#f1f1f1"
              fontSize={0.2}
              maxWidth={1.1}
              anchorX="center"
              anchorY="middle"
            >
              {category.label.toUpperCase()}
            </Text>

            {items.map((frame, index) => (
              <FrameCard
                key={frame.id}
                frame={frame}
                selected={frame.id === selectedFrameId}
                position={[-2.2 + index * 1.9, shelfY + 0.08, shelfZ]}
                onSelectFrame={onSelectFrame}
              />
            ))}
          </group>
        );
      })}
    </group>
  );
}
