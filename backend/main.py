# backend/main.py
import sys
import os
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

import asyncio
from backend.core import MCPServer

# Agent fonksiyonlarını içeri al
from backend.agents.llm_agent import run_agent as llm_agent_fn
from backend.agents.product_agent import run_agent as product_agent_fn
from backend.agents.price_agent import run_agent as price_agent_fn
from backend.agents.delivery_agent import run_agent as delivery_agent_fn
from backend.agents.dispatcher_agent import run_agent as dispatcher_agent_fn

async def main():
    mcp = MCPServer(name="CLIProductMCP")

    # Agent'ları MCP'ye kaydet
    mcp.register_agent("llm_agent", llm_agent_fn)
    mcp.register_agent("product_agent", product_agent_fn)
    mcp.register_agent("price_agent", price_agent_fn)
    mcp.register_agent("delivery_agent", delivery_agent_fn)
    mcp.register_agent("dispatcher", dispatcher_agent_fn)

    # Kullanıcıdan prompt al
    prompt = input("📝 Aradığınız ürünü yazın: ")

    # Dispatcher'a yönlendir
    task = {
        "agent": "dispatcher",
        "input": prompt
    }

    result = await mcp.run(task)
    print("\n✅ Önerilen Ürünler:")
    for item in result.get("result", []):
        print(f"🟢 {item['name']} - {item['price']} TL")

if __name__ == "__main__":
    asyncio.run(main())




