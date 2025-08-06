import { getModelUrl } from "../utils/getModelUrl";

export default function CombinationViewer({ products, onClose }) {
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
      <div style={{ display: "flex", gap: "20px" }}>
        {/* Manken */}
        <model-viewer
          src="/models/manken.glb"
          camera-controls
          auto-rotate
          exposure="1.3"
          shadow-intensity="1"
          environment-image="neutral"
          style={{ width: "300px", height: "500px" }}
        ></model-viewer>

        {/* Seçilen Ürünler */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {products.map((p, i) => {
            const url = getModelUrl(p.name);
            return (
              url && (
                <model-viewer
                  key={i}
                  src={url}
                  camera-controls
                  auto-rotate
                  exposure="1.3"
                  shadow-intensity="1"
                  environment-image="neutral"
                  style={{ width: "200px", height: "200px" }}
                ></model-viewer>
              )
            );
          })}
        </div>
      </div>

      <button
        onClick={onClose}
        style={{
          marginTop: "20px",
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
