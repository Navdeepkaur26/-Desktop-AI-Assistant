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

    if (text === "") {
        return;
    }

    // Show user's message
    const userMessage = document.createElement("div");
    userMessage.className = "message user";
    userMessage.innerText = text;

    chatBox.appendChild(userMessage);

    userInput.value = "";

    // Show thinking message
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


        if (!response.ok) {
            throw new Error("Server error");
        }


        const data = await response.json();

        botMessage.innerText = data.reply;

        chatBox.scrollTop = chatBox.scrollHeight;


    } catch (error) {

        console.error("Connection error:", error);

        botMessage.innerText =
            "Server naal connection nahi ho reha 😕";
    }
}



// ================= MICROPHONE =================

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;


if (!SpeechRecognition) {

    console.log("Speech recognition not supported.");

    micBtn.addEventListener("click", () => {
        alert("Speech recognition Chrome vich available nahi hai.");
    });

} else {

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;


    // Mic button
    micBtn.addEventListener("click", () => {

        console.log("MIC STARTED 🎤");

        micBtn.innerText = "🔴";

        try {
            recognition.start();
        } catch (error) {
            console.log("Mic already running");
        }

    });


    // Mic started
    recognition.onstart = () => {

        console.log("Listening... 🎤");

        micBtn.innerText = "🔴";
    };


    // Voice result
    recognition.onresult = (event) => {

        const text =
            event.results[0][0].transcript;

        console.log("You said:", text);

        userInput.value = text;

        micBtn.innerText = "🎤";
    };


    // Mic error
    recognition.onerror = (event) => {

        console.log("MIC ERROR:", event.error);

        micBtn.innerText = "🎤";
    };


    // Mic stopped
    recognition.onend = () => {

        console.log("MIC STOPPED");

        micBtn.innerText = "🎤";
    };

}