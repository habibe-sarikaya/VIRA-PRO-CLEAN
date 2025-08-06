# backend/agents/llm_agent.py

import os
import re
import json
from tkinter import E
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

client = OpenAI(
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1"
)

def parse_user_input(prompt: str):
    response = client.chat.completions.create(
        model="llama3-8b-8192",
        messages=[
            {"role": "system", "content": "Kullanıcının ayakkabı veya kıyafet isteğini JSON formatında parçala. Sadece JSON olarak dön."},
            {"role": "user", "content": prompt}
        ],
        temperature=0.2
    )

    content = response.choices[0].message.content
    print("🧠 Model yanıtı:", content)

    json_match = re.search(r"```(?:json)?\n(.*?)```", content, re.DOTALL)
    json_str = json_match.group(1) if json_match else content.strip()

    try:
        parsed = json.loads(json_str)
        return parsed
    except Exception as e:
        print("⚠️ JSON parse edilemedi:", e)
        return None


def normalize_parsed_result(parsed: dict) -> dict:
    color_map = {
        "red": "kırmızı", "black": "siyah", "white": "beyaz",
        "blue": "mavi", "green": "yeşil", "yellow": "sarı",
        "kırmızı": "kırmızı", "siyah": "siyah", "beyaz": "beyaz"
    }

    type_map = {
        "clothing": "elbise", "dress": "elbise",
        "sport shoes": "spor ayakkabı", "sneakers": "spor ayakkabı",
        "elbise": "elbise", "ayakkabı": "spor ayakkabı"
    }

    day_map = {
        "monday": "pazartesi", "tuesday": "salı", "wednesday": "çarşamba",
        "thursday": "perşembe", "friday": "cuma",
        "saturday": "cumartesi", "sunday": "pazar"
    }

    # Renk
    color = parsed.get("color", "").lower().strip()
    parsed["color"] = color_map.get(color, color)

    # Tip
    typ = parsed.get("type", "").lower().strip()
    parsed["type"] = type_map.get(typ, typ)

    # Fiyat
    price_raw = parsed.get("price", "")
    price_str = str(price_raw).lower().replace("tl", "").replace("₺", "").replace("altı", "").strip()
    try:
        parsed["price_limit"] = int("".join(filter(str.isdigit, price_str)))
    except Exception:
        parsed["price_limit"] = None

    # Gün
    delivery = parsed.get("delivery", "").lower().strip()
    parsed["delivery_day"] = day_map.get(delivery, None)

    parsed["location"] = parsed.get("location", None)
    return parsed


# ✅ FastMCP uyumlu fonksiyon
def run_agent(prompt: str) -> dict:
    parsed_raw = parse_user_input(prompt)
    parsed = normalize_parsed_result(parsed_raw)
    parsed["original_prompt"] = prompt
    return parsed


