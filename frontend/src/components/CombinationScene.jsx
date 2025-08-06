import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export default function CombinationScene({ products, onClose }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mountNode = mountRef.current;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
    camera.position.set(0, 0.5, 1.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(600, 500);
    if (mountNode) mountNode.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.minDistance = 0.5;
    controls.maxDistance = 200;

    // ✅ Geliştirilmiş ışıklandırma sistemi
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7); // ortam ışığı
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1); // yönsel ışık
    directionalLight.position.set(5, 10, 7.5);
    scene.add(directionalLight);

    const loader = new GLTFLoader();

    // ✅ Manken yükle
    loader.load("/models/manken.glb", (gltf) => {
      const model = gltf.scene;
      model.scale.set(1, 1, 1);
      model.position.set(0, -1, 0);
      scene.add(model);
    });

    // ✅ Ürünlerin konumlandırma ayarları
    const modelConfig = {
      "Jordan": {
        path: "/models/air_jordan.glb",
        scale: [0.29, 0.3, 0.37],
        position: [0, -48, -0.9]
      },
      "Beyaz": {
        path: "/models/skirt_9.glb",
        scale: [0.05, 0.06, 0.055],
        position: [0, -79, -1.7]
      },
      "Bluz": {
        path: "/models/crop.glb",
        scale: [3.4, 3, 3.8],
        position: [0, -55, 0.3]
      },
      "Beyaz Pantolon": {
        path: "/models/beyaz_pant.glb",
        scale: [0.3, 0.3, 0.3],
        position: [0, -1.6, 0]
      },
      "Siyah": {
        path: "/models/etek.glb",
        scale: [0.045, 0.038, 0.06],
        position: [0, -49.5, 1.2]
      },
      "Çizgili Tişört": {
        path: "/models/cizgili_tişört.glb",
        scale: [3.4, 3, 3.8],
        position: [0, -55, 0.3]
      },
      "Prada": {
        path: "/models/prada_canta.glb",
        scale: [28, 28, 25],
        position: [15, -8, 3]
      }
    };

    // ✅ Seçilen ürünleri ekle
    products.forEach((p) => {
      const config = Object.entries(modelConfig).find(([key]) =>
        p.name.includes(key)
      );
      if (config) {
        const { path, scale, position } = config[1];
        loader.load(path, (gltf) => {
          const item = gltf.scene;
          item.scale.set(...scale);
          item.position.set(...position);
          scene.add(item);
        });
      }
    });

    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      if (
        mountNode &&
        renderer.domElement &&
        mountNode.contains(renderer.domElement)
      ) {
        mountNode.removeChild(renderer.domElement);
      }
    };
  }, [products]);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.7)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <div ref={mountRef}></div>

      <button
        onClick={onClose}
        style={{
          marginTop: "10px",
          padding: "10px 20px",
          backgroundColor: "#1976d2",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Kapat
      </button>
    </div>
  );
}
