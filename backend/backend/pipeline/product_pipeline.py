import re

def run_dispatcher(user_input: str) -> list[dict]:
    """
    Kullanıcının giriş cümlesini analiz eder ve ilgili agent'lara yönlendirir.
    """
    dispatches = []

    # LLM Agent → her zaman ilk parsing işi
    dispatches.append({
        "agent": "llm_agent",
        "input": user_input
    })

    # Teslimat günü varsa → delivery_agent
    if re.search(r"\b(cuma|cumartesi|pazar|pazartesi|salı|çarşamba|perşembe)\b", user_input.lower()):
        dispatches.append({
            "agent": "delivery_agent",
            "input": user_input
        })

    # Kargoya verilsin ifadesi varsa → shipping_agent
    if re.search(r"\bkargoya verilsin|bugün kargoya\b", user_input.lower()):
        dispatches.append({
            "agent": "shipping_agent",
            "input": user_input
        })

    # Fiyat geçiyorsa → price_agent
    if re.search(r"\d+ ?tl|lira|fiyat", user_input.lower()):
        dispatches.append({
            "agent": "price_agent",
            "input": user_input
        })

    # Ürün tipi geçiyorsa → product_agent
    if re.search(r"spor ayakkabı|sneaker|ayakkabı", user_input.lower()):
        dispatches.append({
            "agent": "product_agent",
            "input": user_input
        })

    return dispatches
