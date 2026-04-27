# 📚 Emple — Study Groups Platform

A full-stack study group dashboard built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Express.js**.

---

## 🗂 Project Structure

```
studygroup/
├── backend/       → Express.js REST API (TypeScript)
└── frontend/      → Next.js 14 App (TSX + Tailwind)
```

---

## 🚀 Quick Start

### 1. Backend (Express — port 4000)

```bash
cd backend
npm install
npm run dev
```

Backend runs at: `http://localhost:4000`

---

### 2. Frontend (Next.js — port 3000)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:3000`

> **Both must run at the same time.** The Next.js config proxies `/api/*` to `http://localhost:4000`.

---

## ✨ Features

| Feature | Description |
|---|---|
| **My Groups** | See all groups you own or are a member of |
| **Suggested Groups** | Discover and join new study groups |
| **Create Group** | Create your own group with name, subject, max members, Meet link |
| **Join / Leave** | Join suggested groups; leave or delete your own |
| **Search** | Real-time debounced search across all groups |
| **Notifications** | Bell icon with unread count; mark one or all as read |
| **Dark / Light Theme** | CSS variable-based theming (dark by default) |
| **Responsive Sidebar** | Collapsible sidebar with tooltips when collapsed |
| **Animated Border** | Rotating conic-gradient card border effect |

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/groups` | Get my groups + suggested groups |
| `GET` | `/api/groups/search?q=` | Search all groups |
| `POST` | `/api/groups` | Create a new group |
| `POST` | `/api/groups/:id/join` | Join a suggested group |
| `DELETE` | `/api/groups/:id` | Leave (member) or delete (owner) |
| `GET` | `/api/notifications` | Get all notifications |
| `PATCH` | `/api/notifications/:id/read` | Mark one as read |
| `PATCH` | `/api/notifications/read-all` | Mark all as read |

---

## 🎨 Theme

Theming is controlled by CSS variables in `frontend/src/app/globals.css`.  
Toggle `.light` class on `<body>` to switch to light mode.

```css
--orange: #f15a22;
--bg: #0e0f13;
--surface: #161820;
--text: #f0f0f4;
```

---

## 🛠 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS, Axios, react-hot-toast, lucide-react
- **Backend**: Express.js, TypeScript, ts-node-dev, uuid, cors
- **Styling**: CSS custom properties + Tailwind utility classes
- **Fonts**: Inter + Syne (Google Fonts)
