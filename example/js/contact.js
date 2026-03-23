import { renderNavbar } from "./navbar.js";
import { Eventizer, StateUpdater } from "../framework/index.js";

export function renderContact() {
  document.body.innerHTML = "";
  renderNavbar();

  const section = document.createElement("section");
  section.innerHTML = `
    <h2>Write your message here and Steven will answer</h2>
    <div id="chatbox"></div>
    <input type="text" id="userInput" placeholder="Type a message..." />
    <div class="chat-buttons">
      <button id="sendMsg">Send</button>
      <button id="clearChat">Clear Chat</button>
    </div>
  `;

  document.body.appendChild(section);

  const chatbox = document.getElementById("chatbox");
  const input = document.getElementById("userInput");

  // Use StateUpdater for cross-tab syncing
  const chatState = new StateUpdater("chatMessages", []);

  // Show messages initially and on state updates
  chatState.subscribe((messages) => {
    chatbox.innerHTML = "";
    messages.forEach((msg) => appendMessage(msg.sender, msg.text));
  });

  // Send message on Enter
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  });

  // Send message on click WITH Eventizer
  Eventizer("click", "#sendMsg", handleSend);

  // Clear chat WITH Eventizer
  Eventizer("click", "#clearChat", () => {
    chatState.setState([]);  // Clear using StateUpdater
  });

  function handleSend() {
    const userMsg = input.value.trim();
    if (userMsg === "") return;

    const messages = chatState.getState();
    chatState.setState([
      ...messages,
      { sender: "You", text: userMsg },
      { sender: "Steven", text: "And then?" },
    ]);

    input.value = "";
  }

  function appendMessage(sender, text) {
    const msg = document.createElement("div");
    msg.innerHTML = `<strong>${sender}:</strong> ${text}`;
    chatbox.appendChild(msg);
    chatbox.scrollTop = chatbox.scrollHeight;
  }
}


// --- Vanilla version for comparison ---

//   const sendBtn = document.getElementById("sendMsg");
//   const clearBtn = document.getElementById("clearChat");

  // Load messages from localStorage
//   const savedMessages = JSON.parse(localStorage.getItem("chatMessages") || "[]");
//   savedMessages.forEach((msg) => appendMessage(msg.sender, msg.text));

  // Send message on Enter
//   input.addEventListener("keydown", (e) => {
//     if (e.key === "Enter") {
//       handleSend();
//     }
//   });

  // Send message on click
//   sendBtn.addEventListener("click", handleSend);

  // Clear chat
//   clearBtn.addEventListener("click", () => {
//     localStorage.removeItem("chatMessages");
//     chatbox.innerHTML = "";
//   });

//   function handleSend() {
//     const userMsg = input.value.trim();
//     if (userMsg === "") return;

//     appendAndStoreMessage("You", userMsg);
//     appendAndStoreMessage("Steven", "And then?");
//     input.value = "";
//   }

//   function appendMessage(sender, text) {
//     const msg = document.createElement("div");
//     msg.innerHTML = `<strong>${sender}:</strong> ${text}`;
//     chatbox.appendChild(msg);
//     chatbox.scrollTop = chatbox.scrollHeight;
//   }

//   function appendAndStoreMessage(sender, text) {
//     appendMessage(sender, text);

//     const messages = JSON.parse(localStorage.getItem("chatMessages") || "[]");
//     messages.push({ sender, text });
//     localStorage.setItem("chatMessages", JSON.stringify(messages));
//   }
// }
