import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, MeshReflectorMaterial } from '@react-three/drei';
import { Box, CircularProgress } from '@mui/material';
import * as THREE from 'three';

function CarModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const modelRef = React.useRef<THREE.Group>(null);

  React.useEffect(() => {
    if (modelRef.current) {
      const box = new THREE.Box3().setFromObject(modelRef.current);
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z);
      const scale = 4 / maxDim;
      modelRef.current.scale.setScalar(scale);

      box.setFromObject(modelRef.current);
      const center = box.getCenter(new THREE.Vector3());
      modelRef.current.position.sub(center);
      modelRef.current.position.y = -box.min.y + 0.1;

      modelRef.current.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.castShadow = true;
          child.receiveShadow = true;
          if (child.material instanceof THREE.MeshStandardMaterial) {
            child.material.metalness = 0.6;
            child.material.roughness = 0.3;
          }
        }
      });
    }
  }, []);

  return <primitive ref={modelRef} object={scene.clone()} />;
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
      <planeGeometry args={[50, 50]} />
      <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.1} />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 10, 5]} intensity={2} castShadow />
      <directionalLight position={[-5, 5, -5]} intensity={1} color="#38bdf8" />
      <directionalLight position={[0, 5, -10]} intensity={1.5} color="#0ea5e9" />
      <CarModel url="/assets/car_model.glb" />
      <Ground />
      <OrbitControls
        enableZoom={false}
        autoRotate
        autoRotateSpeed={1}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 4}
      />
    </>
  );
}

function HeroBackground3D() {
  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        zIndex: 0,
      }}
    >
      <Suspense
        fallback={
          <Box sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}>
            <CircularProgress sx={{ color: '#0ea5e9' }} />
          </Box>
        }
      >
        <Canvas camera={{ position: [0, 2, 8], fov: 45 }} shadows gl={{ antialias: true }}>
          <Scene />
        </Canvas>
      </Suspense>
    </Box>
  );
}

export default HeroBackground3D;