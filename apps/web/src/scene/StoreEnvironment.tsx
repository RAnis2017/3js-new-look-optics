import { type FrameProduct } from "../data/frameCatalog";
import { FrameShelves } from "./FrameShelves";

type StoreEnvironmentProps = {
  categories: { id: string; label: string }[];
  frames: FrameProduct[];
  selectedFrameId: string;
  onSelectFrame: (frameId: string) => void;
};

export function StoreEnvironment({
  categories,
  frames,
  selectedFrameId,
  onSelectFrame,
}: StoreEnvironmentProps) {
  return (
    <group>
      <ambientLight intensity={0.42} />
      <directionalLight
        castShadow
        color="#ffffff"
        intensity={1.2}
        position={[4, 7, 6]}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight color="#c7c7c7" intensity={0.8} position={[-4, 3, -4]} />
      <pointLight color="#f1f1f1" intensity={0.6} position={[5, 3, 2]} />

      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#ececec" roughness={0.2} metalness={0.16} />
      </mesh>

      <mesh position={[0, 2.35, -7.4]} receiveShadow>
        <boxGeometry args={[16, 4.7, 0.2]} />
        <meshStandardMaterial color="#141414" roughness={0.7} metalness={0.08} />
      </mesh>
      <mesh position={[-7.9, 2.35, 0]} receiveShadow>
        <boxGeometry args={[0.2, 4.7, 16]} />
        <meshStandardMaterial color="#191919" roughness={0.72} metalness={0.08} />
      </mesh>
      <mesh position={[7.9, 2.35, 0]} receiveShadow>
        <boxGeometry args={[0.2, 4.7, 16]} />
        <meshStandardMaterial color="#191919" roughness={0.72} metalness={0.08} />
      </mesh>

      <mesh position={[0, 4.7, 0]} receiveShadow>
        <boxGeometry args={[16, 0.2, 16]} />
        <meshStandardMaterial color="#f4f4f4" roughness={0.6} metalness={0.05} />
      </mesh>

      <mesh position={[0, 1.8, 7.7]} receiveShadow>
        <boxGeometry args={[4, 3.2, 0.22]} />
        <meshStandardMaterial color="#111111" roughness={0.5} metalness={0.3} />
      </mesh>

      <FrameShelves
        categories={categories}
        frames={frames}
        selectedFrameId={selectedFrameId}
        onSelectFrame={onSelectFrame}
      />
    </group>
  );
}
