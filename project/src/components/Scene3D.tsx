import { useEffect, useRef } from 'react';
import * as THREE from 'three';

import img from "./../assets/pngwing.com.png";
import img2 from "./../assets/pngwing.com (1).png";
import img3 from "./../assets/pngwing.com (2).png";
import img4 from "./../assets/pngwing.com (3).png";

interface Scene3DProps {
  onLoadComplete?: () => void;
}

export default function Scene3D({ onLoadComplete }: Scene3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);

  const objectsRef = useRef<
    { mesh: THREE.Object3D; velocity: THREE.Vector2; position: THREE.Vector2 }[]
  >([]);

  useEffect(() => {
    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    mountRef.current?.appendChild(renderer.domElement);

    // إضاءة محسّنة
    const ambient = new THREE.AmbientLight(0xffffff, 1);
    const pointLight = new THREE.PointLight(0xffffff, 1.2, 100);
    pointLight.position.set(5, 5, 5);
    scene.add(ambient, pointLight);

    // تحميل صورة بخامة محسنة ولمعة
    const createImageObject = (imagePath: string, w = 1.2, h = 1.2) => {
      const textureLoader = new THREE.TextureLoader();
      const texture = textureLoader.load(imagePath);
      const geometry = new THREE.PlaneGeometry(w, h);
      const material = new THREE.MeshStandardMaterial({
        map: texture,
        transparent: true,
        metalness: 0.5,
        roughness: 0.2,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geometry, material);
      return mesh;
    };

    const objects = [
      {
        mesh: createImageObject(img, 1, 1),
        velocity: new THREE.Vector2(0.0012, 0.0009),
        position: new THREE.Vector2(0, 0),
      },
      {
        mesh: createImageObject(img2, 1, 1),
        velocity: new THREE.Vector2(-0.001, 0.0011),
        position: new THREE.Vector2(1, -1),
      },
      {
        mesh: createImageObject(img3, 2.5, 2.5),
        velocity: new THREE.Vector2(0.001, -0.0008),
        position: new THREE.Vector2(-1.2, 1.3),
      },
      {
        mesh: createImageObject(img4),
        velocity: new THREE.Vector2(-0.0009, -0.0007),
        position: new THREE.Vector2(1.5, 0.7),
      },
    ];

    objects.forEach(({ mesh }) => {
      scene.add(mesh);
    });

    objectsRef.current = objects;
    sceneRef.current = scene;
    cameraRef.current = camera;
    rendererRef.current = renderer;

    // الحركة + التصادم
    const animate = () => {
      requestAnimationFrame(animate);

      const boundsX = window.innerWidth / 200 - 2.5;
      const boundsY = window.innerHeight / 200 - 2.5;

      // تحديث المواقع والارتداد من الحواف
      objectsRef.current.forEach((obj) => {
        obj.position.x += obj.velocity.x;
        obj.position.y += obj.velocity.y;

        if (obj.position.x > boundsX || obj.position.x < -boundsX)
          obj.velocity.x *= -1;

        if (obj.position.y > boundsY || obj.position.y < -boundsY)
          obj.velocity.y *= -1;

        obj.mesh.position.set(obj.position.x, obj.position.y, 0);
        obj.mesh.rotation.z += 0.001;
      });

      // كشف تصادم الصور مع بعض وارتدادها
      for (let i = 0; i < objectsRef.current.length; i++) {
        for (let j = i + 1; j < objectsRef.current.length; j++) {
          const objA = objectsRef.current[i];
          const objB = objectsRef.current[j];

          const dx = objA.position.x - objB.position.x;
          const dy = objA.position.y - objB.position.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          const minDistance = 1.2; // تقدر تعدلها حسب حجم الصور

          if (distance < minDistance) {
            // انعكاس السرعات بشكل بسيط
            const temp = objA.velocity.clone();
            objA.velocity.copy(objB.velocity);
            objB.velocity.copy(temp);
          }
        }
      }

      renderer.render(scene, camera);
    };

    animate();
    setTimeout(() => onLoadComplete?.(), 500);

    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [onLoadComplete]);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-0"
      style={{ pointerEvents: "none" }}
    />
  );
}
