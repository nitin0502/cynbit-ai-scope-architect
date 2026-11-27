# Cynbit AI Scope Architect

An interactive full-stack project scoping and technical architecture generator built to upgrade Cynbit Technologies' client intake experience.

## Live Demo & Architecture
- **Frontend:** React (Vite), Tailwind CSS, DaisyUI, Lucide Icons
- **Backend:** Node.js, Express.js, Google Generative AI SDK (`gemini-3.8-flash` with automated fallback chain)
- **Database:** MongoDB Atlas (Mongoose ODM)

## Local Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/nitin0502/cynbit-ai-scope-architect.git
cd cynbit-ai-scope-architect
```

### 2. Configure & Start the Backend (`server`)
```bash
cd server
npm install
```

Create a `server/.env` file with:
```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_uri
GEMINI_API_KEY=your_gemini_api_key
```

Start the Express server:
```bash
npm run dev
```

### 3. Configure & Start the Frontend (`client`)
Open a second terminal:
```bash
cd client
npm install
```

Create a `client/.env` file with:
```env
VITE_API_URL=http://localhost:5000
```

Start the Vite dev server:
```bash
npm run dev
```