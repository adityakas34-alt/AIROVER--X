const sendBtn = document.getElementById("sendBtn");
const chatInput = document.getElementById("chatInput");
const messages = document.getElementById("messages");

sendBtn.addEventListener("click", sendMessage);

chatInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});

function sendMessage() {

    const text = chatInput.value.trim();

    if (text === "") {
        return;
    }

    const userMessage = document.createElement("p");

    userMessage.textContent = "You: " + text;

    userMessage.style.background = "#1769e0";
    userMessage.style.padding = "10px";
    userMessage.style.marginTop = "8px";
    userMessage.style.borderRadius = "8px";

    messages.appendChild(userMessage);

    chatInput.value = "";

    const botMessage = document.createElement("p");

    botMessage.textContent =
        "AI: Dashboard is working. Firebase will be connected next.";

    botMessage.className = "bot";

    botMessage.style.marginTop = "8px";

    messages.appendChild(botMessage);

    messages.scrollTop = messages.scrollHeight;
}