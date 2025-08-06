import modelMapData from "../data/modelMap.json";

export function getModelUrl(productName) {
  const found = modelMapData.find(item =>
    productName.toLowerCase().includes(item.keyword.toLowerCase())
  );
  return found ? found.modelUrl : null;
}
