# ⚡ AI SaaS Dashboard

### One Dashboard. Multiple AI Tools.

**A modern full-stack AI platform for writing, coding, summarizing, and everyday productivity.**

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square\&logo=react\&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square\&logo=node.js\&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square\&logo=mongodb\&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38BDF8?style=flat-square\&logo=tailwind-css\&logoColor=white)

---

## 🚀 What is this?

**AI SaaS Dashboard** brings several useful AI tools into one simple workspace. Users can chat with AI, write emails, generate content, understand code, and summarize text without switching between different applications.

The project includes a responsive frontend, Node.js API, MongoDB database, authentication, AI provider integration, usage history, prompt library, and a separate admin panel.

> **Built as a real full-stack application — not just a frontend template.**

---

## ✨ Features

### 👤 User

* 💬 AI Chat with conversation history
* ✉️ Professional Email Writer
* ✍️ AI Content Generator
* 💻 Code Explainer
* 📄 Text Summarizer
* 📚 Prompt Library
* 🕓 AI Request History
* 📊 Dashboard usage overview
* 👤 Profile and Settings
* 🌙 Light / Dark Mode
* 📱 Responsive design

### 🛡️ Admin

* 🔐 Separate Admin Login
* 👥 User Management
* 📋 Platform-wide AI History
* 💳 Free / Pro / Enterprise plan management
* 📊 Usage monitoring
* ⚙️ Site Settings
* 🔑 Role-based access control

---

## 🧠 AI Providers

The AI layer is provider-agnostic, allowing the application to work with different providers through configuration.

* Google Gemini
* OpenAI
* Anthropic Claude
* OpenRouter

Example:

```env
AI_PROVIDER=gemini
```

---

## 🛠️ Tech Stack

| Part           | Technology         |
| -------------- | ------------------ |
| Frontend       | React 18 + Vite    |
| Styling        | Tailwind CSS       |
| Routing        | React Router       |
| Animation      | Framer Motion      |
| Charts         | Recharts           |
| Backend        | Node.js + Express  |
| Database       | MongoDB + Mongoose |
| Authentication | JWT + bcryptjs     |
| Validation     | express-validator  |
| File Uploads   | Multer             |

---

## 📁 Project Structure

```text
ai-saas-project/
│
├── frontend/          # React application
│   └── src/
│       ├── features/
│       ├── components/
│       ├── layouts/
│       ├── context/
│       └── routes/
│
├── backend/           # Node.js + Express API
│   └── src/
│       ├── controllers/
│       ├── services/
│       ├── repositories/
│       ├── models/
│       ├── middleware/
│       └── routes/
│
├── PROJECT_STATUS.md
├── README.md
└── .gitignore
```

---

## 🔐 Authentication

The platform uses JWT authentication with role-based authorization.

**User flow:**

`Register → Login → JWT → Protected Dashboard`

**Admin flow:**

`Admin Login → Role Verification → Admin Session → Admin Dashboard`

Regular users cannot access protected admin routes without the required role.

---

## 🚀 Getting Started

### Requirements

* Node.js 18+
* MongoDB or MongoDB Atlas
* API key from a supported AI provider

### Backend

```bash
cd backend
npm install
```

Create `.env` from `.env.example` and add your configuration:

```env
MONGO_URI=mongodb://localhost:27017/ai_saas_dashboard
JWT_SECRET=your-secret
AI_PROVIDER=gemini
GEMINI_API_KEY=your-api-key
```

Start the backend:

```bash
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open:

`http://localhost:5173`

---

## 🔑 Environment Variables

Keep real credentials inside `.env` and **never commit them to GitHub**.

```env
MONGO_URI=your-mongodb-uri
JWT_SECRET=your-jwt-secret
AI_PROVIDER=gemini
GEMINI_API_KEY=your-api-key
OPENAI_API_KEY=your-api-key
CLAUDE_API_KEY=your-api-key
OPENROUTER_API_KEY=your-api-key
CORS_ALLOWED_ORIGINS=http://localhost:5173
```

Use `.env.example` to show the required variable names without exposing real secrets.

---

## 📊 Dashboard

The dashboard provides a quick overview of AI activity, including recent requests, tool usage, and shortcuts to the main AI features.

---

## 📚 Prompt Library

Reusable prompts can be organized into categories such as:

* Writing
* Marketing
* Development
* Productivity
* Education
* Business
* Social Media

---

## 🕓 AI History

Users can view and manage previous AI requests.

* Search history
* Filter by tool
* View previous results
* Delete requests

---

## 💳 Subscriptions

The platform is structured around three plans:

| Plan           | Purpose                              |
| -------------- | ------------------------------------ |
| **Free**       | Basic AI access with limited usage   |
| **Pro**        | Higher usage and additional features |
| **Enterprise** | Organization-focused capabilities    |

Payment processing can be integrated separately in a future release.

---

## 🗺️ Roadmap

* [x] Authentication
* [x] AI Dashboard
* [x] AI Chat
* [x] Email Writer
* [x] Content Generator
* [x] Code Explainer
* [x] Text Summarizer
* [x] Prompt Library
* [x] AI History
* [x] Admin Panel
* [x] User Management
* [x] Subscription Management
* [ ] Stripe Payment Integration
* [ ] Password Reset Emails
* [ ] Advanced Analytics
* [ ] Public API
* [ ] Team Accounts

---

## 🔒 Security

* Password hashing with bcryptjs
* JWT authentication
* Protected API routes
* Role-based authorization
* Request validation
* CORS configuration
* Rate limiting
* Environment-based secrets

**Never upload `.env` or real API keys to GitHub.**

---

## 📄 License

This project is licensed under the **MIT License**.

---

### ⚡ AI SaaS Dashboard

**One workspace. Multiple AI capabilities.**

Built with ❤️ using React, Node.js, MongoDB, and AI.
