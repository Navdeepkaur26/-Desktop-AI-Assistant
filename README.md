md


🤖 Desktop AI Assistant
A smart AI assistant built with HTML, CSS, JavaScript, Node.js, Express, and Google Gemini API.

✨ Features
💬 AI-powered chat

⚡ Real-time responses using Gemini API

🎨 Clean and responsive chat interface

⌨️ Enter key support for sending messages

🎤 Voice input support (experimental)

🔐 API key stored securely using environment variables

🛠️ Technologies Used
HTML

CSS

JavaScript

Node.js

Express.js

Google Gemini API

dotenv

CORS

📁 Project Structure
Desktop-AI-Assistant/
│
├── index.html
├── style.css
├── script.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md

🚀 How to Run
1. Clone the repository
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd Desktop-AI-Assistant                                                                                                                                                   
2. Install dependencies
npm install                                                                                                                                                                 
3. Add your Gemini API key
Create a .env file in the project folder:

GEMINI_API_KEY=your_api_key_here
Never upload your .env file or API key to GitHub.

4. Start the server
node server.js
The backend will run at:

http://localhost:3000                                                                                                                                                              
5. Open the assistant
Open index.html in your browser and start chatting.

🔒 Security
The Gemini API key is loaded from the .env file and should never be committed to GitHub.

Recommended .gitignore:

.env
node_modules/                                                                                                                                                                 
🔮 Future Improvements
🎤 Improved voice recognition

🔊 Text-to-speech responses

🖥️ Desktop automation commands

🕐 Time and date commands

🌐 Web search integration

🧠 Conversation memory

🎨 More advanced UI

