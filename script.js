const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");
const micBtn = document.getElementById("micBtn");

// ================= SEND MESSAGE =================

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});

async function sendMessage() {

    const text = userInput.value.trim();

    if (text === "") return;

    const userMessage = document.createElement("div");
    userMessage.className = "message user";
    userMessage.innerText = text;
    chatBox.appendChild(userMessage);

    userInput.value = "";

    const botMessage = document.createElement("div");
    botMessage.className = "message bot";
    botMessage.innerText = "Thinking... 🤔";
    chatBox.appendChild(botMessage);

    chatBox.scrollTop = chatBox.scrollHeight;

    try {

        const response = await fetch("http://localhost:3000/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: text
            })
        });

        const data = await response.json();

        botMessage.innerText = data.reply;

        speak(data.reply);

    } catch (error) {

        console.error("Connection error:", error);

        botMessage.innerText =
            "Server naal connection nahi ho reha 😕";
    }
}



// ================= MIC =================

// ================= MIC =================

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (!SpeechRecognition) {

    console.error("Speech Recognition Chrome vich supported nahi hai.");

} else {

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    let isListening = false;

    micBtn.addEventListener("click", async function () {

        console.log("🎤 MIC BUTTON CLICKED");

        try {

            // First request microphone permission
            const stream = await navigator.mediaDevices.getUserMedia({
                audio: true
            });

            console.log("✅ Microphone permission granted");

            // Stop test stream
            stream.getTracks().forEach(track => track.stop());

            if (!isListening) {

                recognition.start();

            }

        } catch (error) {

            console.error("❌ MICROPHONE ERROR:", error);

            alert(
                "Microphone access nahi mil reha.\n\n" +
                "Chrome te Windows microphone permission check karo."
            );
        }
    });

    recognition.onstart = function () {

        isListening = true;

        console.log("🎤 LISTENING...");

        micBtn.innerText = "🔴";
    };

    recognition.onresult = function (event) {

        const text =
            event.results[0][0].transcript;

        console.log("🗣️ YOU SAID:", text);

        userInput.value = text;

        micBtn.innerText = "🎤";

        // Automatically send voice message
        sendMessage();
    };

    recognition.onerror = function (event) {

        console.error("❌ MIC ERROR:", event.error);

        micBtn.innerText = "🎤";

        isListening = false;

        if (event.error === "not-allowed") {

            alert(
                "Microphone permission denied.\n" +
                "Chrome + Windows microphone permission ON karo."
            );
        }

        if (event.error === "no-speech") {

            console.log("Koi speech detect nahi hoi.");
        }
    };

    recognition.onend = function () {

        console.log("🎤 MIC STOPPED");

        isListening = false;

        micBtn.innerText = "🎤";
    };
}
        

// ================= TEXT TO SPEECH =================

function speak(text) {

    if (!("speechSynthesis" in window)) {
        return;
    }

    window.speechSynthesis.cancel();

    const speech =
        new SpeechSynthesisUtterance(text);

    speech.lang = "en-IN";
    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;

    window.speechSynthesis.speak(speech);
}
