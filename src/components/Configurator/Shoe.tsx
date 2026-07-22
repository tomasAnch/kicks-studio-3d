import { useEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { Box3, Group, Mesh, MeshStandardMaterial, Vector3 } from "three";
import { useConfiguratorStore } from "../../store/configurator";
import { getFinishOption, type PartId } from "../../data/options";

const MODEL_URL = "/models/shoe.glb";
// Decodificador Draco servido localmente desde /public (sin CDN externo).
const DRACO_PATH = "/draco/";
// Largo máximo del modelo en unidades de escena (normalizado).
const TARGET_SIZE = 1.7;

export function Shoe() {
  const { scene } = useGLTF(MODEL_URL, DRACO_PATH);
  const parts = useConfiguratorStore((state) => state.parts);
  const invalidate = useThree((state) => state.invalidate);

  // Normaliza escala/posición sobre un CLON (la escena cacheada no se toca:
  // así el memo es seguro ante el doble render de StrictMode) y mapea
  // nombre de material → instancia (los materiales se comparten con el clon).
  const { normalized, materials } = useMemo(() => {
    const cloned = scene.clone(true);

    const box = new Box3().setFromObject(cloned);
    const size = box.getSize(new Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    cloned.scale.setScalar(TARGET_SIZE / maxDim);

    const scaledBox = new Box3().setFromObject(cloned);
    const center = scaledBox.getCenter(new Vector3());
    // Centrado en X/Z y apoyado sobre el "piso" (y = 0).
    cloned.position.set(-center.x, -scaledBox.min.y, -center.z);

    const group = new Group();
    group.add(cloned);

    const materials = new Map<string, MeshStandardMaterial>();
    cloned.traverse((object) => {
      const mesh = object as Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      const material = mesh.material as MeshStandardMaterial;
      materials.set(material.name, material);
    });

    return { normalized: group, materials };
  }, [scene]);

  // Aplica color + acabado cada vez que cambia la configuración.
  // En frameloop "demand" hay que invalidar para forzar un repintado,
  // porque mutar el material directamente no dispara render automáticamente.
  useEffect(() => {
    for (const [partId, config] of Object.entries(parts)) {
      const material = materials.get(partId as PartId);
      if (!material) continue;
      const finish = getFinishOption(config.finish);
      material.color.set(config.color);
      material.roughness = finish.roughness;
      material.metalness = finish.metalness;
    }
    invalidate();
  }, [parts, materials, invalidate]);

  return <primitive object={normalized} />;
}

useGLTF.preload(MODEL_URL, DRACO_PATH);
