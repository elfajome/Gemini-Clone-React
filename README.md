
# 🤖 Gemini Clone (React)

---

📋 **Description**  
A modern and interactive Gemini Clone built using React JS and the Gemini API.
This project simulates a conversational AI assistant, providing users with a clean chat interface to send prompts and receive dynamic responses in real-time.

---

✅ **What This Project Covers**

-Build a fully responsive chat interface with React.
-Fetch AI-generated responses using the Gemini API.
-Support for sending prompts via Enter key or button click.
-Display conversation history with user/assistant message bubbles.
-Handle API loading states and errors gracefully.
-Environment variable setup for secure API keys.
-Clear code structure following React best practices.

---

🚀 **Features Implemented**

-Responsive chat UI (desktop & mobile).
-User prompt input with instant rendering.
-Assistant responses dynamically fetched from API.
-Typing/loading indicators for better UX.
-Error handling for failed API calls.
-Configurable .env file for Gemini API key & endpoint.
-Clean component-based architecture in React.
-Simple and intuitive user experience.

---

🌟 **Ideas for Future Enhancements**

-Add streaming responses (token by token).
-Save conversation history in localStorage.
-Support multiple chat sessions.
-Add light/dark mode toggle.
-Integrate speech-to-text or voice output.
-Deploy on Vercel/Netlify with production API setup.

---

🛠️ **Technologies Used**

- React (Vite)
- JavaScript (ES6+)
- Gemini API
-CSS3(animation)
- Responsive Design

---

🌐 **Live Demo**  
👉 https://ibrahim-farouk.github.io/Gemini-Clone-React/

---

📸 **Screenshots**  

<img width="1920" height="914" alt="screen 1" src="https://github.com/user-attachments/assets/6c1947b9-1498-4fba-be0b-3882aa70cd53" />
<img width="1920" height="917" alt="screen 2" src="https://github.com/user-attachments/assets/d777057f-107a-4361-9668-1de284e2a3d1" />


---

📦 **How to Run Locally**

# Clone the repository
git clone https://github.com/elfajome/Gemini-Clone-React.git

# Navigate into the folder
cd gemini-clone

# Install dependencies
npm install

# Add your API key in src/config/gemini.js
const ai = new GoogleGenAI({ apiKey: "API_KEY" });

# Start development server
npm run dev
