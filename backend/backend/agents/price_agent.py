# backend/agents/price_agent.py

def filter_by_price(products: list, price_limit: int = None) -> list:
    if not products:
        return []
    if not price_limit:
        return products
    return [p for p in products if p.get("price", float("inf")) <= price_limit]

# ✅ FastMCP uyumlu fonksiyon
def run_agent(user_data: dict) -> list:
    products = user_data.get("products", [])
    price_limit = user_data.get("price_limit")
    return filter_by_price(products, price_limit)

