import { Environment } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useState } from "react";
import { fetchCatalog } from "./api/catalogClient";
import {
  frameCatalog,
  frameCategories,
  type FrameCategory,
  type FrameProduct,
} from "./data/frameCatalog";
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
  const [categories, setCategories] = useState(frameCategories);
  const [frames, setFrames] = useState<FrameProduct[]>(frameCatalog);
  const [selectedCategory, setSelectedCategory] = useState<FrameCategory | "all">("all");
  const [selectedFrameId, setSelectedFrameId] = useState(frameCatalog[0]?.id ?? "");
  const [list, setList] = useState<string[]>([]);
  const [quality, setQuality] = useState<"auto" | "high" | "balanced">("auto");
  const [catalogLoading, setCatalogLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadCatalog = async () => {
      const payload = await fetchCatalog();

      if (!active) {
        return;
      }

      setCategories(payload.categories);
      setFrames(payload.products);
      setSelectedFrameId(payload.products[0]?.id ?? "");
      setCatalogLoading(false);
    };

    void loadCatalog();

    return () => {
      active = false;
    };
  }, []);

  const activeCategory =
    selectedCategory !== "all" && !categories.some((category) => category.id === selectedCategory)
      ? "all"
      : selectedCategory;

  const visibleFrames = useMemo(() => {
    if (activeCategory === "all") {
      return frames;
    }

    return frames.filter((frame) => frame.category === activeCategory);
  }, [activeCategory, frames]);

  const selectedFrame = useMemo(() => {
    return frames.find((frame) => frame.id === selectedFrameId) ?? visibleFrames[0] ?? null;
  }, [frames, selectedFrameId, visibleFrames]);

  const isMobileViewport =
    typeof window !== "undefined" && window.matchMedia("(max-width: 900px)").matches;
  const resolvedQuality = quality === "auto" ? (isMobileViewport ? "balanced" : "high") : quality;
  const dpr: [number, number] = resolvedQuality === "high" ? [1, 2] : [0.75, 1.3];
  const enableShadows = resolvedQuality === "high";

  const addToList = () => {
    if (!selectedFrame) {
      return;
    }

    setList((current) => {
      if (current.includes(selectedFrame.id)) {
        return current;
      }
      return [...current, selectedFrame.id];
    });
  };

  return (
    <main className="app-shell">
      <div className="scene-wrap">
        <Canvas shadows={enableShadows} dpr={dpr} camera={{ position: [0, 1.7, 7.8], fov: 55 }}>
          <Suspense fallback={<SceneFallback />}>
            <fog attach="fog" args={["#060607", 9, 24]} />
            <StoreEnvironment
              categories={categories}
              frames={visibleFrames}
              selectedFrameId={selectedFrame?.id ?? ""}
              onSelectFrame={setSelectedFrameId}
            />
            <Environment preset="warehouse" />
            <StoreNavigator />
          </Suspense>
        </Canvas>
      </div>

      <section className="intro-card" aria-label="Store intro">
        <p className="kicker">3JS NEW LOOK OPTICS</p>
        <h1>Futuristic Frame Gallery</h1>
        <p>
          Click once to lock camera. Move with <kbd>WASD</kbd>. Choose a category, select a frame
          from the shelf, and add it to your shortlist.
        </p>

        <div className="category-row" role="tablist" aria-label="Frame categories">
          <button
            type="button"
            className={activeCategory === "all" ? "chip active" : "chip"}
            onClick={() => setSelectedCategory("all")}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={activeCategory === category.id ? "chip active" : "chip"}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="quality-row" role="group" aria-label="Render quality">
          <span>Quality</span>
          <button
            type="button"
            className={quality === "auto" ? "chip active" : "chip"}
            onClick={() => setQuality("auto")}
          >
            Auto
          </button>
          <button
            type="button"
            className={quality === "balanced" ? "chip active" : "chip"}
            onClick={() => setQuality("balanced")}
          >
            Balanced
          </button>
          <button
            type="button"
            className={quality === "high" ? "chip active" : "chip"}
            onClick={() => setQuality("high")}
          >
            High
          </button>
        </div>

        {selectedFrame ? (
          <div className="selection-panel">
            <p className="selection-name">{selectedFrame.name}</p>
            <p className="selection-meta">
              {selectedFrame.category.toUpperCase()} - ${selectedFrame.price}
            </p>
            <button type="button" className="add-btn" onClick={addToList}>
              Add To List
            </button>
          </div>
        ) : (
          <div className="selection-panel">
            <p className="selection-name">No frames in this category yet.</p>
          </div>
        )}

        <p className="mirror-prompt">
          {catalogLoading
            ? "Loading live catalog..."
            : "Mirror zone is live in next phase. Walk toward the dark front panel."}
        </p>
      </section>

      <div className="hud-pill" aria-label="List status">
        List: {list.length}
      </div>
      <div className="crosshair" aria-hidden="true" />
    </main>
  );
}

export default App;
