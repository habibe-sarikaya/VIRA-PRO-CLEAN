
# 🛍️ VIRA - Virtual Intelligent Retail Assistant

**VIRA** is an AI-powered smart shopping assistant that enhances the online retail experience through voice and image-based product discovery, 3D previews, and personalized combination suggestions. Users can interact with the chatbot to explore products, visualize outfit combinations on a 3D mannequin, and proceed to checkout — all within a single, seamless interface.

This project was developed as part of the [BTK Hackathon 2025] AI challenge under the e-commerce category.

---

## 🎯 Project Goals

VIRA aims to:

- Help users find and combine clothing items effortlessly through natural interaction.
- Provide a fun and futuristic shopping journey using voice and image search.
- Allow users to preview outfits on a 3D model before purchasing.
- Integrate MCP (Model Context Protocol) to ensure scalable AI integration and context-awareness across sessions.

---

## 🧩 System Architecture

### 🖥️ Frontend

The frontend is built with **React + Vite** and offers:
- Real-time chatbot interface
- Voice & image-based search
- Product cards with cart/combination buttons
- 3D preview of outfit combinations
- Snackbar-style notifications
- Modern and mobile-friendly design (Material UI)

### ⚙️ Backend

The backend is developed in **Python** and organized under the `backend/` folder. It includes:

#### 🧠 AI Agent System (MCP-based)

Under `backend/agents/`:
- `delivery_agent.py`: Manages response delivery and final output
- `dispatcher_agent.py`: Coordinates between LLM and functional agents
- `llm_agent.py`: Handles natural language queries using MCP
- `price_agent.py`: Suggests optimized product sets based on user budget
- `product_agent.py`: Fetches product recommendations

#### 🔄 Pipelines

Under `backend/pipeline/`:
- `product_pipeline.py`: Orchestrates request handling through a defined agent chain using MCP.

#### 🔧 Tools

Under `backend/tools/`:
- `core.py`: Contains shared utility functions
- `server.py`: Main entry point for serving the backend (FastAPI/Flask style)

> 🗂 `.env` file contains sensitive config and environment variables.

---

## 🔧 Tech Stack

| Layer        | Technologies Used                                               |
|--------------|------------------------------------------------------------------|
| **Frontend** | React (Vite), Material UI, Web Speech API, Three.js              |
| **Backend**  | Python, FastAPI/Flask, MCP Protocol, Custom AI Agents            |
| **Database** | Firestore (for chat storage & authentication via Firebase)       |
| **AI/ML**    | MCP: Model Context Protocol (LLM integration, prompt routing)    |
| **3D**       | Three.js for outfit preview on a 3D mannequin                    |

---

## ⚙️ Key Features

- 🎙️ Voice Search
- 📷 Image Search
- 🧠 Conversational AI (MCP)
- 👗 3D Outfit Previews
- 🛒 Smart Cart & Checkout Flow
- 💬 Saved Conversations with Titles

---

## 🚀 How to Run

### 🔹 Frontend
```bash
cd frontend
npm install
npm run dev
```

### 🔹 Backend
```bash
cd backend
# Activate virtual environment if available
# source .venv/bin/activate (Linux/macOS)
# .venv\\Scripts\\activate (Windows)

# Run server (FastAPI or Flask)
python server.py
```

> ⚠️ Make sure to configure `.env` and Firebase credentials properly.

---

## 🧠 What is MCP?

**Model Context Protocol (MCP)** is a modular AI agent framework that allows for:
- Layered agent execution (e.g., language, product, price)
- Prompt routing and chaining logic
- Reusable and scalable AI workflows

It enables dynamic conversations and intelligent decision-making within the shopping experience.

---

## 👥 Team

| Name                 | Role                                         |
|----------------------|----------------------------------------------|
| **Habibe Sarıkaya**     | Frontend Development (React, UI/UX)          |
| **Mehdi Miraç Arat**    | Backend Development, AI Agent System  |
| **Fatmanur Çalışkan**   | Backend Development, AI Agent System  |

---

## 📄 License

This project was developed exclusively for **BTK Hackathon 2025**.  
All rights reserved. Do not distribute or reuse without team permission.

---

## 📬 Contact

For questions or collaboration, feel free to reach out to any team member via GitHub.
=======
# VIRA
Virtual Intelligent Retail Assistant (VIRA) is a smart shopping chatbot that helps users discover and combine products interactively with voice and image search, 3D previews, and personalized shopping experiences.

