// import { useState } from "react";
// import { getModelConfig } from "../utils/getModelConfig";
// import { getModelUrl } from "../utils/getModelUrl";

// export default function ProductCard({ product, onAddToCombination, onAddToCart }) {
//   const [showAR, setShowAR] = useState(false);
//   const [hoveredButton, setHoveredButton] = useState(null);
//   const modelUrl = getModelUrl(product.name);

//   const buttonStyle = {
//     padding: "8px 14px",
//     borderRadius: "6px",
//     border: "none",
//     backgroundColor: "#1976d2",
//     color: "#fff",
//     fontWeight: "bold",
//     cursor: "pointer",
//     transition: "all 0.2s ease-in-out",
//     boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
//   };

//   const hoverStyle = {
//     backgroundColor: "#2e7d32", // yeşil tonu
//     transform: "scale(1.05)",
//   };

//   const getStyle = (btnName) =>
//     hoveredButton === btnName ? { ...buttonStyle, ...hoverStyle } : buttonStyle;

//   return (
//     <div
//       className="card"
//       style={{
//         border: "1px solid #ccc",
//         padding: "10px",
//         marginBottom: "10px",
//         borderRadius: "8px",
//         background: "#fff",
//         boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
//       }}
//     >
//       {product.image && (
//         <img
//           src={product.image}
//           alt={product.name}
//           style={{
//             width: "100%",
//             maxHeight: "200px",
//             objectFit: "contain",
//             marginBottom: "10px",
//           }}
//         />
//       )}

//       <h3>{product.name}</h3>
//       <p>
//         <strong>Fiyat:</strong> {product.price} TL
//       </p>
//       {product.deliveryTime && (
//         <p>
//           <strong>Kargo Süresi:</strong> {product.deliveryTime}
//         </p>
//       )}

//       <div
//         style={{
//           display: "flex",
//           gap: "10px",
//           flexWrap: "wrap",
//           marginTop: "10px",
//         }}
//       >
//         <button
//           style={getStyle("site")}
//           onMouseEnter={() => setHoveredButton("site")}
//           onMouseLeave={() => setHoveredButton(null)}
//           onClick={() => window.open(product.link, "_blank")}
//         >
//           Siteye Git
//         </button>

//         <button
//           style={getStyle("kombine")}
//           onMouseEnter={() => setHoveredButton("kombine")}
//           onMouseLeave={() => setHoveredButton(null)}
//           onClick={() => {
//             const config = getModelConfig(product.name);
//             onAddToCombination({
//               ...product,
//               ...(config || {}),
//             });
//           }}
//         >
//           Kombine Ekle
//         </button>

//         {onAddToCart && (
//           <button
//             style={getStyle("sepet")}
//             onMouseEnter={() => setHoveredButton("sepet")}
//             onMouseLeave={() => setHoveredButton(null)}
//             onClick={() => onAddToCart(product)}
//           >
//             Sepete Ekle
//           </button>
//         )}

//         {modelUrl && (
//           <button
//             style={getStyle("ar")}
//             onMouseEnter={() => setHoveredButton("ar")}
//             onMouseLeave={() => setHoveredButton(null)}
//             onClick={() => setShowAR(true)}
//           >
//             AR ile Dene
//           </button>
//         )}
//       </div>

//       {showAR && (
//         <div className="modal" style={{ marginTop: "15px" }}>
//           <iframe
//             title="3D Model"
//             src={modelUrl}
//             frameBorder="0"
//             allowFullScreen
//             width="100%"
//             height="480"
//           ></iframe>
//           <button
//             style={{ marginTop: "10px" }}
//             onClick={() => setShowAR(false)}
//           >
//             Kapat
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

import { useState } from "react";
import { getModelConfig } from "../utils/getModelConfig";
import { getModelUrl } from "../utils/getModelUrl";

export default function ProductCard({ product, onAddToCombination, onAddToCart }) {
  const [showAR, setShowAR] = useState(false);
  const [hoveredButton, setHoveredButton] = useState(null);
  const modelUrl = getModelUrl(product.name);

  const baseButtonStyle = {
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#1976d2",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "14px",
    cursor: "pointer",
    transition: "all 0.2s ease-in-out",
    boxShadow: "0 3px 8px rgba(0,0,0,0.2)",
  };

  const hoverStyle = {
    backgroundColor: "#2e7d32",
    transform: "scale(1.05)",
  };

  const getStyle = (btnName) =>
    hoveredButton === btnName
      ? { ...baseButtonStyle, ...hoverStyle }
      : baseButtonStyle;

  return (
    <div
      className="card"
      style={{
        border: "1px solid #ddd",
        padding: "16px",
        marginBottom: "20px",
        borderRadius: "12px",
        background: "#fff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        maxWidth: "500px",
      }}
    >
      {product.image && (
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: "200px",
            objectFit: "contain",
            borderRadius: "8px",
            marginBottom: "16px",
            backgroundColor: "#f8f8f8",
          }}
        />
      )}

      <h3 style={{ marginBottom: "8px" }}>{product.name}</h3>
      <p>
        <strong>Fiyat:</strong> {product.price} TL
      </p>
      {product.deliveryTime && (
        <p>
          <strong>Kargo Süresi:</strong> {product.deliveryTime}
        </p>
      )}

      <div
        style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          marginTop: "16px",
        }}
      >
        <button
          style={getStyle("site")}
          onMouseEnter={() => setHoveredButton("site")}
          onMouseLeave={() => setHoveredButton(null)}
          onClick={() => window.open(product.link, "_blank")}
        >
          Siteye Git
        </button>

        <button
          style={getStyle("kombine")}
          onMouseEnter={() => setHoveredButton("kombine")}
          onMouseLeave={() => setHoveredButton(null)}
          onClick={() => {
            const config = getModelConfig(product.name);
            onAddToCombination({
              ...product,
              ...(config || {}),
            });
          }}
        >
          Kombine Ekle
        </button>

        {onAddToCart && (
          <button
            style={getStyle("sepet")}
            onMouseEnter={() => setHoveredButton("sepet")}
            onMouseLeave={() => setHoveredButton(null)}
            onClick={() => onAddToCart(product)}
          >
            Sepete Ekle
          </button>
        )}

        {modelUrl && (
          <button
            style={getStyle("ar")}
            onMouseEnter={() => setHoveredButton("ar")}
            onMouseLeave={() => setHoveredButton(null)}
            onClick={() => setShowAR(true)}
          >
            AR ile Dene
          </button>
        )}
      </div>

      {showAR && (
        <div className="modal" style={{ marginTop: "20px" }}>
          <iframe
            title="3D Model"
            src={modelUrl}
            frameBorder="0"
            allowFullScreen
            width="100%"
            height="480"
          ></iframe>
          <button
            style={{
              marginTop: "10px",
              ...baseButtonStyle,
              backgroundColor: "#9e9e9e",
            }}
            onClick={() => setShowAR(false)}
          >
            Kapat
          </button>
        </div>
      )}
    </div>
  );
}
