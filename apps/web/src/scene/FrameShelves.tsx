import { useMemo } from "react";
import { useTexture } from "@react-three/drei";
import { type FrameProduct, frameCatalog, frameCategories } from "../data/frameCatalog";

type FrameCardProps = {
  frame: FrameProduct;
  position: [number, number, number];
};

function FrameCard({ frame, position }: FrameCardProps) {
  const texture = useTexture(frame.image);

  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[0.34, 0.22, 0.02]} />
        <meshStandardMaterial color="#ededed" roughness={0.25} metalness={0.15} />
      </mesh>
      <mesh position={[0, 0, 0.012]}>
        <planeGeometry args={[0.31, 0.19]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

export function FrameShelves() {
  const grouped = useMemo(() => {
    return frameCategories.map((category, categoryIndex) => {
      const items = frameCatalog.filter((item) => item.category === category.id);
      return { category, items, categoryIndex };
    });
  }, []);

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
            {items.map((frame, index) => (
              <FrameCard
                key={frame.id}
                frame={frame}
                position={[-2.2 + index * 1.9, shelfY + 0.08, shelfZ]}
              />
            ))}
            <mesh position={[3.65, shelfY + 0.12, shelfZ]}>
              <planeGeometry args={[1.2, 0.36]} />
              <meshBasicMaterial color="#0d0d0d" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
