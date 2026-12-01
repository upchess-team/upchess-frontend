"use client";

import { Suspense, useEffect, useLayoutEffect, useRef } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Group, OrthographicCamera, PMREMGenerator } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

type PawnSceneProps = {
  active: boolean;
  onReady: () => void;
  onFailure: () => void;
};

function Pawn({ active, onReady, onFailure }: PawnSceneProps) {
  const { scene: model } = useLoader(GLTFLoader, "/hero/pawn.glb");
  const turntable = useRef<Group>(null);
  const { gl, scene, camera, size, invalidate, get } = useThree();

  useLayoutEffect(() => {
    // Three.js 객체의 명령형 갱신에는 R3F 저장소의 현재 객체를 사용한다.
    const { camera } = get();
    if (!(camera instanceof OrthographicCamera)) return;
    // 회전 전체를 감싸는 지름에 여백을 더해 세로와 가로 화면 모두 잘림을 방지한다.
    camera.zoom = Math.min(size.width, size.height) / 4.1;
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, size.width, size.height, invalidate, get]);

  useEffect(() => {
    const { scene } = get();
    const room = new RoomEnvironment();
    const generator = new PMREMGenerator(gl);
    const environment = generator.fromScene(room, 0.04);
    scene.environment = environment.texture;
    scene.environmentIntensity = 1.6;
    const handleLoss = (event: Event) => {
      event.preventDefault();
      onFailure();
    };
    gl.domElement.addEventListener("webglcontextlost", handleLoss);
    onReady();
    invalidate();
    return () => {
      gl.domElement.removeEventListener("webglcontextlost", handleLoss);
      scene.environment = null;
      environment.dispose();
      generator.dispose();
      room.dispose();
    };
  }, [gl, scene, onReady, onFailure, invalidate, get]);

  useFrame((_, delta) => {
    if (!active || !turntable.current) return;
    // 다시 표시할 때 긴 경과 시간을 제한해 멈춘 각도부터 자연스럽게 재개한다.
    turntable.current.rotation.y =
      (turntable.current.rotation.y +
        (Math.min(delta, 0.05) * Math.PI * 2) / 14) %
      (Math.PI * 2);
  });

  return (
    <group ref={turntable}>
      <group rotation={[0, 0, (8 * Math.PI) / 180]}>
        <primitive object={model} position={[0, -1.6325, 0]} />
      </group>
    </group>
  );
}

/** GLB 재질을 유지하며 외부 이미지가 필요 없는 실내 환경광으로 비춘다. */
export default function PawnScene(props: PawnSceneProps) {
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 8], near: 0.1, far: 30 }}
      dpr={[1, 1.5]}
      frameloop={props.active ? "always" : "never"}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      fallback={null}
      events={() => ({ enabled: false, priority: 0 })}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <Suspense fallback={null}>
        <Pawn {...props} />
      </Suspense>
    </Canvas>
  );
}
