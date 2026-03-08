import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Environment } from "@react-three/drei";
import { StoreEnvironment } from "./scene/StoreEnvironment";
import { StoreNavigator } from "./scene/StoreNavigator";
import "./App.css";

function SceneFallback() {
  return (
    <mesh>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshNormalMaterial />
    </mesh>
  );
}

function App() {
  return (
    <main className="app-shell">
      <div className="scene-wrap">
        <Canvas shadows camera={{ position: [0, 1.7, 7.8], fov: 55 }}>
          <Suspense fallback={<SceneFallback />}>
            <fog attach="fog" args={["#060607", 9, 24]} />
            <StoreEnvironment />
            <Environment preset="warehouse" />
            <StoreNavigator />
          </Suspense>
        </Canvas>
      </div>
      <section className="intro-card" aria-label="Store intro">
        <p className="kicker">3JS NEW LOOK OPTICS</p>
        <h1>Futuristic Frame Gallery</h1>
        <p>Phase 1 foundation: immersive 3D shelf layout with image-driven frame rendering.</p>
      </section>
    </main>
  );
}

export default App;
