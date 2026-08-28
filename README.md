# 🤖 Desktop AI Assistant

A smart AI assistant built using HTML, CSS, JavaScript, Node.js, Express.js and Google Gemini API.

## ✨ Features

- 💬 AI-powered chat
- ⚡ Real-time responses using Google Gemini API
- 🎤 Voice input using Web Speech API
- 🔊 Text-to-Speech responses
- ⌨️ Enter key support
- 🎨 Clean and simple chat interface
- 🔐 Secure API key using environment variables

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- Google Gemini API
- Web Speech API
- dotenv
- CORS

## 📁 Project Structure

Desktop-AI-Assistant/
├── index.html
├── style.css
├── script.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md

## 🎤 Voice Assistant

The assistant supports voice interaction using the Web Speech API.

🎤 Voice Input → 🗣️ Speech Recognition → 📝 Speech to Text → 🤖 Gemini AI → 💬 AI Response → 🔊 Text to Speech

## 🚀 How to Run

### 1. Clone the Repository

git clone <YOUR_GITHUB_REPOSITORY_URL>

cd Desktop-AI-Assistant

### 2. Install Dependencies

npm install

### 3. Add Gemini API Key

Create a .env file in the project folder.

GEMINI_API_KEY=your_api_key_here

⚠️ Never upload your .env file or API key to GitHub.

### 4. Start the Server

node server.js

The server will run on:

http://localhost:3000

### 5. Open the Assistant

Open http://localhost:3000 in your browser.

Allow microphone permission to use the voice feature.

## 🔒 Security

The Gemini API key is stored in the .env file and should never be uploaded to GitHub.

Recommended .gitignore:

.env
node_modules/

## 🔮 Future Improvements

- 🖥️ Desktop automation
- 🌐 Web search integration
- 🕐 Time and date commands
- 🧠 Conversation memory
- 🎤 Improved voice recognition
- 🔊 Better and more natural voice responses
- ⚙️ Custom voice commands
- 🎨 Advanced UI and animations
- 📱 Improved responsive design

## 📌 Project Status

### ✅ Completed

- AI chat
- Gemini API integration
- Voice input
- Web Speech API
- Speech recognition
- Text-to-Speech
- Express backend
- Basic responsive interface
- Secure API key handling

### 🚧 Planned

- Desktop automation
- Web search
- Conversation memory
- Custom commands
- Advanced voice features
- Advanced UI

