const chat = document.getElementById("chat");

function addMessage(text, sender) {
  const div = document.createElement("div");
  div.className = "message " + sender;
  div.textContent = (sender === "user" ? "You: " : "AI: ") + text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

async function sendMessage() {
  const input = document.getElementById("message");
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  addMessage("Typing...", "ai");

  try {
    const response = await fetch("https://api.cohere.ai/v1/chat", {
      method: "POST",
      headers: {
        Authorization: "Bearer 3VJxkGjYTQKDnqBJFpyVQjWhQqBGZ4r0TBNScLLC",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: text,
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    // remove "Typing..."
    chat.lastChild.remove();

    let aiReply = data.text || "No response";
    addMessage(aiReply, "ai");
  } catch (e) {
    chat.lastChild.remove();
    addMessage("Error: " + e.message, "ai");
  }
}
