# # backend/server.py

# from fastapi import FastAPI
# from pydantic import BaseModel
# from backend.core import MCPServer

# # Agent fonksiyonlarını import et
# from backend.agents.llm_agent import run_agent as llm_agent_fn
# from backend.agents.product_agent import run_agent as product_agent_fn
# from backend.agents.price_agent import run_agent as price_agent_fn
# from backend.agents.delivery_agent import run_agent as delivery_agent_fn
# from backend.agents.dispatcher_agent import run_agent as dispatcher_agent_fn

# # FastAPI uygulaması başlat
# app = FastAPI(title="FastMCP Product Server")

# # MCP sunucusunu başlat
# mcp = MCPServer(name="ProductSearchMCP")

# # Agent'ları MCP'ye kaydet
# mcp.register_agent("llm_agent", llm_agent_fn)
# mcp.register_agent("product_agent", product_agent_fn)
# mcp.register_agent("price_agent", price_agent_fn)
# mcp.register_agent("delivery_agent", delivery_agent_fn)
# mcp.register_agent("dispatcher", dispatcher_agent_fn)

# # İstek yapısı
# class MCPTask(BaseModel):
#     agent: str
#     input: dict | str  # str (llm veya dispatcher) ya da dict (diğerleri)

# @app.post("/run")
# async def run_mcp(task: MCPTask):
#     result = await mcp.run(task.dict())
#     return result

# backend/server.py

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from backend.core import MCPServer

# Agent fonksiyonlarını import et
from backend.agents.llm_agent import run_agent as llm_agent_fn
from backend.agents.product_agent import run_agent as product_agent_fn
from backend.agents.price_agent import run_agent as price_agent_fn
from backend.agents.delivery_agent import run_agent as delivery_agent_fn
from backend.agents.dispatcher_agent import run_agent as dispatcher_agent_fn

# FastAPI uygulaması başlat
app = FastAPI(title="FastMCP Product Server")

# CORS middleware'i ekle (Frontend'ten istek alabilmek için)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # frontend adresin sabitse buraya onu yazabilirsin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MCP sunucusunu başlat
mcp = MCPServer(name="ProductSearchMCP")

# Agent'ları MCP'ye kaydet
mcp.register_agent("llm_agent", llm_agent_fn)
mcp.register_agent("product_agent", product_agent_fn)
mcp.register_agent("price_agent", price_agent_fn)
mcp.register_agent("delivery_agent", delivery_agent_fn)
mcp.register_agent("dispatcher", dispatcher_agent_fn)

# 🧠 MCP task endpoint'i (mevcut)
class MCPTask(BaseModel):
    agent: str
    input: dict | str  # str (llm veya dispatcher) ya da dict (diğerleri)

@app.post("/run")
async def run_mcp(task: MCPTask):
    result = await mcp.run(task.dict())
    return result

# 🛍️ Ürün arama endpoint'i (frontend burayı çağıracak)
@app.post("/search")
async def search_product(request: Request):
    data = await request.json()
    user_query = data.get("message")

    if not user_query:
        return {"products": []}

    # Dispatcher agent zincirini çalıştır
    results = dispatcher_agent_fn(user_query)

    # Frontend'e sade bir formatla dön
    return {
        "products": [
            {
                "name": p.get("name"),
                "price": p.get("price"),
                "image": p.get("image"),
                "link": p.get("link")
            }
            for p in results
        ]
    }
