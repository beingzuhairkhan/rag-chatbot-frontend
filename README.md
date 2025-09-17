Demo Video Link : https://drive.google.com/file/d/16G8gjup-pZ0vh1Szaz1LuLavyTUmIQa7/view

# News Assistant Frontend

Frontend for News Assistant, a React-based chat interface that communicates with the backend and displays AI responses.

Tech Stack:

* React (Vite) – UI framework
* React Query – API state management
* Tailwind / SCSS – Styling
* Lucide Icons – Icons
* WebSocket / REST – Real-time chat communication

Setup Instructions:

1. Clone the repository: git clone [https://github.com/beingzuhairkhan/rag-chatbot-frontend.git]
2. Install dependencies: npm install
3. Set environment variables in .env: VITE\_API\_URL=[http://localhost:3001/api](http://localhost:3001/api)
4. Start the frontend: npm run dev
5. Open [http://localhost:5173](http://localhost:5173) in your browser

Features:

* Interactive chat with AI assistant
* Session-based chat history with reset option
* Streaming typing effect for assistant responses
* Displays sources for answers when available
* Responsive layout for mobile and desktop

End-to-End Flow:

1. Send Query – User types a message → frontend sends it to backend via API or WebSocket
2. Receive Response – Backend returns AI-generated message and optional sources
3. Update UI – Messages appended to chat list; scroll auto-updates to latest
4. Session Management – Session ID stored in localStorage; can be reset with a button

# Frontend
![alt text](./src/assets/frontend.png)

# Redis (upstash)
![alt text](./src/assets/redis.png)

# Pinecone (vector DB)
![alt text](./src/assets/pinecone.png)

# Postgresql (Neon DB)
![alt text](./src/assets/neonDB.png)

# jinai (Embeddings)
![alt text](./src/assets/jinai.png)
