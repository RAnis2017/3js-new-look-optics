/* eslint-disable react-hooks/immutability */
import { PointerLockControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { Vector3 } from "three";

const MOVE_SPEED = 3.2;
const BOUNDS = {
  minX: -7.1,
  maxX: 7.1,
  minZ: -6.8,
  maxZ: 7.2,
};

export function StoreNavigator() {
  const { camera } = useThree();
  const pressed = useRef<Record<string, boolean>>({});

  const vectors = useMemo(
    () => ({
      forward: new Vector3(),
      right: new Vector3(),
      velocity: new Vector3(),
    }),
    [],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      pressed.current[event.code] = true;
    };

    const onKeyUp = (event: KeyboardEvent) => {
      pressed.current[event.code] = false;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  useFrame((_, delta) => {
    const moveForward = Number(Boolean(pressed.current.KeyW || pressed.current.ArrowUp));
    const moveBackward = Number(Boolean(pressed.current.KeyS || pressed.current.ArrowDown));
    const moveLeft = Number(Boolean(pressed.current.KeyA || pressed.current.ArrowLeft));
    const moveRight = Number(Boolean(pressed.current.KeyD || pressed.current.ArrowRight));

    const vertical = moveForward - moveBackward;
    const horizontal = moveRight - moveLeft;

    if (vertical === 0 && horizontal === 0) {
      return;
    }

    vectors.velocity.set(0, 0, 0);

    camera.getWorldDirection(vectors.forward);
    vectors.forward.y = 0;
    vectors.forward.normalize();

    vectors.right.crossVectors(vectors.forward, new Vector3(0, 1, 0)).normalize();

    vectors.velocity
      .addScaledVector(vectors.forward, vertical)
      .addScaledVector(vectors.right, horizontal)
      .normalize()
      .multiplyScalar(MOVE_SPEED * delta);

    camera.position.add(vectors.velocity);
    camera.position.x = Math.max(BOUNDS.minX, Math.min(BOUNDS.maxX, camera.position.x));
    camera.position.z = Math.max(BOUNDS.minZ, Math.min(BOUNDS.maxZ, camera.position.z));
    camera.position.y = 1.7;
  });

  return <PointerLockControls selector="#root" />;
}
