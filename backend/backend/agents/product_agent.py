# # import os
# # import re
# # import json
# # from serpapi import GoogleSearch
# # from dotenv import load_dotenv

# # load_dotenv()

# # SERP_API_KEY = os.getenv("SERP_API_KEY")

# # def parse_price(raw_price: str) -> int:
# #     """
# #     Fiyatı düzgün parse eder: "₺1.499,00" → 1499
# #     """
# #     try:
# #         if not raw_price:
# #             return 999999
# #         # Önce TL ve boşluk gibi şeyleri temizle
# #         cleaned = raw_price.replace("₺", "").replace("TL", "").replace(" ", "").strip()
# #         # Nokta ve virgül ayrımını yap
# #         if "," in cleaned and "." in cleaned:
# #             # Örn: 1.499,00 → 1499.00
# #             cleaned = cleaned.replace(".", "").replace(",", ".")
# #         elif "," in cleaned:
# #             # Örn: 1499,00 → 1499.00
# #             cleaned = cleaned.replace(",", ".")
# #         # Float'a çevir sonra int'e
# #         price = int(float(cleaned))
# #         return price
# #     except Exception as e:
# #         print(f"[parse_price] HATA: {e} → {raw_price}")
# #         return 999999

# # def query_products_from_web(prompt: str, max_results: int = 10) -> list:
# #     print(f"🌍 Arama yapılıyor: {prompt}")

# #     search = GoogleSearch({
# #         "q": prompt,
# #         "engine": "google_shopping",
# #         "hl": "tr",
# #         "gl": "tr",
# #         "api_key": SERP_API_KEY
# #     })

# #     results = search.get_dict()

# #     # 🔎 Tam JSON yanıtı bastır (test için)
# #     print("📦 SerpAPI JSON yanıtı:")
# #     print(json.dumps(results, indent=2, ensure_ascii=False))

# #     products = results.get("shopping_results", [])[:max_results]

# #     print(f"🛍️ Bulunan ürün sayısı: {len(products)}")

# #     extracted = []
# #     for p in products:
# #         name = p.get("title", "İsimsiz Ürün")
# #         raw_price = p.get("price", "Bilinmiyor")
# #         link = p.get("link", "Yok")
# #         description = p.get("excerpt") or p.get("description", "")

# #         price = parse_price(raw_price)

# #         item = {
# #             "name": name,
# #             "price": price,
# #             "link": link,
# #             "description": description.lower()
# #         }

# #         print(f"🟢 {name} | {price} TL | {link}")
# #         extracted.append(item)

# #     return extracted

# # # ✅ FastMCP uyumlu fonksiyon
# # def run_agent(user_data: dict) -> list:
# #     prompt = user_data.get("original_prompt", "")
# #     return query_products_from_web(prompt)

# import os
# import re
# import json
# from serpapi import GoogleSearch
# from dotenv import load_dotenv

# load_dotenv()

# SERP_API_KEY = os.getenv("SERP_API_KEY")

# def parse_price(raw_price: str) -> int:
#     """
#     Fiyatı düzgün parse eder: "₺1.499,00" → 1499
#     """
#     try:
#         if not raw_price:
#             return 999999
#         cleaned = raw_price.replace("₺", "").replace("TL", "").replace(" ", "").strip()
#         if "," in cleaned and "." in cleaned:
#             cleaned = cleaned.replace(".", "").replace(",", ".")
#         elif "," in cleaned:
#             cleaned = cleaned.replace(",", ".")
#         price = int(float(cleaned))
#         return price
#     except Exception as e:
#         print(f"[parse_price] HATA: {e} → {raw_price}")
#         return 999999

# def query_products_from_web(prompt: str, max_results: int = 10) -> list:
#     print(f"🌍 Arama yapılıyor: {prompt}")

#     search = GoogleSearch({
#         "q": prompt,
#         "engine": "google_shopping",
#         "hl": "tr",
#         "gl": "tr",
#         "api_key": SERP_API_KEY
#     })

#     results = search.get_dict()

#     print("📦 SerpAPI JSON yanıtı:")
#     print(json.dumps(results, indent=2, ensure_ascii=False))

#     products = results.get("shopping_results", [])[:max_results]

#     print(f"🛍️ Bulunan ürün sayısı: {len(products)}")

#     extracted = []
#     for p in products:
#         name = p.get("title", "İsimsiz Ürün")
#         raw_price = p.get("price", "")
#         # 🔧 Link alanını daha sağlam kontrol et
#         link = p.get("link") or p.get("product_link") or "Link yok"
#         description = p.get("excerpt") or p.get("description", "")

#         price = parse_price(raw_price)

#         item = {
#             "name": name,
#             "price": price,
#             "link": link,
#             "description": description.lower()
#         }

#         if link and link != "Link yok":
#             print(f"🟢 {name} | {price} TL\n🔗 {link}")
#         else:
#             print(f"🟢 {name} | {price} TL\n🔗 Link bulunamadı")

#         extracted.append(item)

#     return extracted

# # ✅ FastMCP uyumlu fonksiyon
# def run_agent(user_data: dict) -> list:
#     prompt = user_data.get("original_prompt", "")
#     return query_products_from_web(prompt)
import os
import re
import json
from serpapi import GoogleSearch
from dotenv import load_dotenv

load_dotenv()

SERP_API_KEY = os.getenv("SERP_API_KEY")

def parse_price(raw_price: str) -> int:
    try:
        if not raw_price:
            return 999999
        cleaned = raw_price.replace("₺", "").replace("TL", "").replace(" ", "").strip()
        if "," in cleaned and "." in cleaned:
            cleaned = cleaned.replace(".", "").replace(",", ".")
        elif "," in cleaned:
            cleaned = cleaned.replace(",", ".")
        price = int(float(cleaned))
        return price
    except Exception as e:
        print(f"[parse_price] HATA: {e} → {raw_price}")
        return 999999

def query_products_from_web(prompt: str, max_results: int = 10) -> list:
    print(f"🌍 Arama yapılıyor: {prompt}")

    search = GoogleSearch({
        "q": prompt,
        "engine": "google_shopping",
        "hl": "tr",
        "gl": "tr",
        "api_key": SERP_API_KEY
    })

    results = search.get_dict()

    print("📦 SerpAPI JSON yanıtı:")
    print(json.dumps(results, indent=2, ensure_ascii=False))

    products = results.get("shopping_results", [])[:max_results]

    print(f"🛍️ Bulunan ürün sayısı: {len(products)}")

    extracted = []
    for p in products:
        name = p.get("title", "İsimsiz Ürün")
        raw_price = p.get("price", "")
        link = p.get("link") or p.get("product_link") or "Link yok"
        description = p.get("excerpt") or p.get("description", "")
        image = p.get("thumbnail") or p.get("image") or None  # 🔧 Görsel buradan alınıyor

        price = parse_price(raw_price)

        item = {
            "name": name,
            "price": price,
            "link": link,
            "image": image,
            "description": description.lower()
        }

        if link and link != "Link yok":
            print(f"🟢 {name} | {price} TL\n🖼️ {image}\n🔗 {link}")
        else:
            print(f"🟢 {name} | {price} TL\n🔗 Link bulunamadı")

        extracted.append(item)

    return extracted

def run_agent(user_data: dict) -> list:
    prompt = user_data.get("original_prompt", "")
    return query_products_from_web(prompt)
