# AI Tutor SaaS

A production-ready AI Tutor SaaS application with text queries, file uploads, and subscription management.

## 🚀 Tech Stack

- **Frontend**: React + Vite, Tailwind CSS, Framer Motion
- **Backend**: Node.js + Express
- **Database**: MongoDB with Mongoose
- **AI Integration**: Claude API or OpenAI API
- **Authentication**: JWT-based

## 🎯 Features

### Core Features
- ✅ User authentication with JWT
- ✅ Text-based AI queries
- ✅ File upload and processing (PDF, DOC, TXT)
- ✅ Usage limit tracking (1 free, 5 premium per day)
- ✅ Premium subscription system
- ✅ Admin dashboard
- ✅ Apple-inspired UI

## 📁 Project Structure

```
ai-tutor-saas/
├── backend/
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   ├── utils/
│   └── server.js
├── frontend/
│   ├── src/
│   ├── public/
│   └── vite.config.js
└── README.md
```

## 🛠️ Setup Instructions

### Backend Setup

```bash
cd backend
npm install
cp config/.env.example .env
# Edit .env with your configuration
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## 📊 Database Schema

See MongoDB collections:
- **Users**: User accounts with plan info and usage tracking
- **Queries**: Stores all user queries and AI responses
- **Subscriptions**: Tracks subscription requests and approvals

## 🔐 Authentication

JWT-based with:
- Register/Login endpoints
- Token refresh mechanism
- Role-based access (User, Admin)

## 💳 Subscription Flow

1. User requests upgrade
2. Payment via MTN Mobile Money (simulated)
3. Admin approval process
4. Automatic user upgrade to premium

## 📝 API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`

### AI
- `POST /api/ai/ask`
- `POST /api/ai/upload`
- `GET /api/ai/history`

### Admin
- `GET /api/admin/users`
- `GET /api/admin/subscriptions`
- `POST /api/admin/approve-subscription`

## 📄 License

MIT
