import modelMapData from "../data/modelMap.json";

export function getModelConfig(productName) {
  return modelMapData.find(item =>
    productName.toLowerCase().includes(item.keyword.toLowerCase())
  );
}
