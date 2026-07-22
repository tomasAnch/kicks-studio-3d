import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import { Shoe } from "./Shoe";
import { useConfiguratorStore } from "../../store/configurator";

export function Scene() {
  const autoRotate = useConfiguratorStore((state) => state.autoRotate);
  // En demand el canvas solo renderiza cuando algo cambia (drag, color, resize),
  // dejando la main thread libre cuando el usuario solo está mirando.
  // Con autoRotate necesitamos always para que el giro sea continuo.
  const frameloop = autoRotate ? "always" : "demand";

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      frameloop={frameloop}
      camera={{ position: [2.1, 0.9, 2.1], fov: 38 }}
      gl={{ antialias: true }}
      role="img"
      aria-label="Zapatilla 3D interactiva de Kicks Studio: rotá con un dedo o el mouse, acercá con pinch o rueda"
    >
      <Suspense fallback={null}>
        {/* Iluminación de estudio generada localmente (sin HDRI externo) */}
        <ambientLight intensity={0.6} />
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 0]}>
            <Lightformer
              form="circle"
              intensity={9}
              position={[0, 5, -9]}
              scale={2}
            />
            <Lightformer
              form="rect"
              intensity={5}
              position={[-5, 1, -1]}
              scale={[2, 0.8, 1]}
            />
            <Lightformer
              form="rect"
              intensity={4}
              position={[5, -1, -1]}
              scale={[2, 0.8, 1]}
            />
            <Lightformer
              form="rect"
              intensity={2}
              position={[0, 0, 5]}
              scale={[3, 1.5, 1]}
            />
          </group>
        </Environment>
        <Shoe />
        <ContactShadows
          position={[0, 0, 0]}
          opacity={0.55}
          scale={6}
          blur={2.4}
          far={2.5}
        />
      </Suspense>
      <OrbitControls
        makeDefault
        target={[0, 0.35, 0]}
        enablePan={false}
        minDistance={1.4}
        maxDistance={5}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 2 - 0.08}
        autoRotate={autoRotate}
        autoRotateSpeed={1.6}
      />
    </Canvas>
  );
}
