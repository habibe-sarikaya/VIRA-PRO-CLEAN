# backend/agents/delivery_agent.py

from datetime import datetime
from tkinter import E

def get_weekday_number(day_name: str) -> int:
    day_name = day_name.lower()
    days = {
        "pazartesi": 0, "salı": 1, "çarşamba": 2,
        "perşembe": 3, "cuma": 4, "cumartesi": 5, "pazar": 6,
        "monday": 0, "tuesday": 1, "wednesday": 2,
        "thursday": 3, "friday": 4, "saturday": 5, "sunday": 6
    }
    return days.get(day_name, -1)

def filter_by_delivery(products: list, delivery_day: str = None, location: str = None) -> list:
    if not products or not delivery_day:
        return products

    delivery_day = delivery_day.lower()
    desired_day_index = get_weekday_number(delivery_day)
    if desired_day_index == -1:
        return products

    today = datetime.today().weekday()
    filtered = []
    for product in products:
        if "delivery_days" in product:
            days = [d.lower() for d in product["delivery_days"]]
            if delivery_day in days:
                filtered.append(product)
        elif "delivery_time" in product:
            try:
                days_later = int(product["delivery_time"])
                estimated_day_index = (today + days_later) % 7
                if estimated_day_index == desired_day_index:
                    filtered.append(product)
            except Exception:
                continue
    return filtered or products

# ✅ FastMCP uyumlu fonksiyon
def run_agent(user_data: dict) -> list:
    products = user_data.get("products", [])
    delivery_day = user_data.get("delivery_day")
    location = user_data.get("location")
    return filter_by_delivery(products, delivery_day, location)

