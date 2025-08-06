# backend/agents/dispatcher_agent.py

from backend.agents.llm_agent import run_agent as llm_agent
from backend.agents.product_agent import run_agent as product_agent
from backend.agents.price_agent import run_agent as price_agent
from backend.agents.delivery_agent import run_agent as delivery_agent

def run_agent(prompt: str) -> list:
    """
    Tüm ajan zincirini sırasıyla yürütür:
    - LLM'den parse
    - Ürün eşleştirme
    - Fiyat filtresi
    - Teslimat filtresi
    """
    print("🚦 Dispatcher başlatıldı")

    # 1. LLM agent → prompt'u analiz et
    parsed_data = llm_agent(prompt)
    print("🧠 LLM sonucu:", parsed_data)

    # 2. Product agent → eşleşen ürünleri bul
    products = product_agent(parsed_data)
    print(f"📦 {len(products)} ürün eşleşti")

    # 3. Price agent → fiyata göre filtrele
    parsed_data["products"] = products
    price_filtered = price_agent(parsed_data)
    print(f"💰 {len(price_filtered)} ürün fiyat filtresine uydu")

    # 4. Delivery agent → teslimat filtresi
    parsed_data["products"] = price_filtered
    delivery_filtered = delivery_agent(parsed_data)
    print(f"🚚 {len(delivery_filtered)} ürün teslimat filtresine uydu")

    return delivery_filtered
