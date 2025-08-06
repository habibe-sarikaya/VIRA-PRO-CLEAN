# backend/core.py

class MCPServer:
    def __init__(self, name="ProductMCP"):
        self.name = name
        self.agents = {}

    def register_agent(self, name, agent_fn):
        self.agents[name] = agent_fn

    async def run(self, task: dict):
        """
        task = {
            "agent": "llm_agent",
            "input": "1500 TL altına cuma günü teslim edilecek siyah ayakkabı"
        }
        """
        agent_name = task.get("agent")
        agent_input = task.get("input")

        if not agent_name or agent_name not in self.agents:
            return {"error": f"Agent '{agent_name}' not found."}

        try:
            result = self.agents[agent_name](agent_input)
            return {"result": result}
        except Exception as e:
            return {"error": str(e)}
