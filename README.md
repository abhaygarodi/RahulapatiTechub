# 🌀 The Vibe Dashboard

A modern, full-stack dashboard application featuring a **glassmorphic UI** with real-time search — built as a technical assignment for **Ravulapati Techub PVT LTD**.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-blue?logo=tailwindcss)
![Express](https://img.shields.io/badge/Express-4-green?logo=express)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js)

---

## ✨ Features

- **REST API** — `GET /api/items?search=<query>` with case-insensitive filtering across name, description, category, and tags
- **Glassmorphism UI** — Frosted glass cards with backdrop blur, depth, and glow effects
- **Real-Time Search** — Debounced search input connected to the backend API
- **Staggered Animations** — Cards animate in sequentially with fade-up transitions
- **Responsive Grid** — 1-col → 2-col → 3-col adaptive layout
- **Loading Skeletons** — Shimmer placeholders while data loads
- **Category Color Coding** — Each category has its own accent color scheme
- **Dark Theme** — Deep indigo/violet gradient mesh background

---

## 🛠️ Tech Stack

| Layer     | Technology                |
|-----------|---------------------------|
| Frontend  | Next.js 15 (App Router)   |
| Styling   | Tailwind CSS 4            |
| Backend   | Node.js + Express 4       |
| Language  | TypeScript / JavaScript   |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/vibe-dashboard.git
cd vibe-dashboard
```

### 2. Start the Backend

```bash
cd backend
npm install
npm run dev
```

The API server starts at **http://localhost:5000**.

You can test it:

```bash
curl http://localhost:5000/api/items
curl http://localhost:5000/api/items?search=ai
```

### 3. Start the Frontend

Open a **new terminal**:

```bash
cd frontend
npm install
npm run dev
```

The app opens at **http://localhost:3000**.

---

## 📁 Project Structure

```
vibe-dashboard/
├── backend/
│   ├── server.js           # Express API server
│   ├── data/
│   │   └── items.js        # Sample data (15 items, 6 categories)
│   └── package.json
├── frontend/
│   ├── src/
│   │   └── app/
│   │       ├── globals.css         # Design system & animations
│   │       ├── layout.tsx          # Root layout with fonts & meta
│   │       ├── page.tsx            # Dashboard page (search, grid)
│   │       └── components/
│   │           ├── Header.tsx      # Animated title & status
│   │           ├── SearchBar.tsx   # Glass search with loading
│   │           └── ItemCard.tsx    # Glass card with hover effects
│   └── package.json
└── README.md
```

---

## 🎨 Design Decisions

- **Glassmorphism** — Used `backdrop-blur`, semi-transparent borders, and layered shadows to create depth without cluttering the interface.
- **Micro-animations** — Staggered fade-in-up entrance, floating icons, and hover scale create a responsive, alive feel.
- **Debounced Search** — 300ms debounce prevents excessive API calls during typing.
- **Skeleton Loading** — Shimmer placeholders maintain layout stability and communicate loading state.
- **Category Colors** — Each of the 6 categories (AI, Cloud, Design, Development, Analytics, Productivity) has a unique gradient color scheme for quick visual identification.

---

## 📝 API Reference

### `GET /api/items`

Returns all items.

**Response:**
```json
{
  "success": true,
  "count": 15,
  "data": [
    {
      "id": 1,
      "name": "Aurora AI Assistant",
      "description": "An intelligent AI-powered assistant...",
      "category": "AI",
      "icon": "🤖",
      "tags": ["Machine Learning", "NLP", "Automation"]
    }
  ]
}
```

### `GET /api/items?search=<query>`

Returns items filtered by query (searches name, description, category, tags).

```bash
GET /api/items?search=design
```

### `GET /api/health`

Health check endpoint.

---

## 👤 Author

Built by **Abhay** for the Ravulapati Techub PVT LTD technical assignment.

---

## 📄 License

MIT
