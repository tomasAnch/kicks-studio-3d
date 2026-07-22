import { lazy, Suspense } from "react";
import { useProgress } from "@react-three/drei";
import { UiPanel } from "./UiPanel";
import styles from "./Configurator.module.css";

// Code-split: three.js (el grueso del bundle) carga en paralelo al shell de UI.
const Scene = lazy(() =>
  import("./Scene").then((module) => ({ default: module.Scene })),
);

function LoaderOverlay() {
  const { active, progress } = useProgress();
  if (!active) return null;

  return (
    <div className={styles.loader} role="status" aria-live="polite">
      <span className={styles.loaderLabel}>Cargando modelo 3D…</span>
<span className={styles.loaderTrack}>
          <span
            className={styles.loaderBar}
            style={{ transform: `scaleX(${Math.max(progress, 0) / 100})` }}
            aria-hidden="true"
          />
        </span>
      <span className={styles.loaderPercent}>{Math.round(progress)}%</span>
    </div>
  );
}

export function Configurator() {
  return (
    <section className={styles.layout} aria-label="Configurador de zapatillas">
      <div className={styles.canvasWrap}>
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
        <LoaderOverlay />
        <p className={styles.hint}>Arrastrá para rotar · Rueda o pinch para acercar</p>
      </div>
      <UiPanel />
    </section>
  );
}
