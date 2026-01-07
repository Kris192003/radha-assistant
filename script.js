const micBtn = document.getElementById("micBtn");
const statusText = document.getElementById("status");
const userText = document.getElementById("userText");
const radhaText = document.getElementById("radhaText");

let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
  alert("Speech Recognition not supported. Use Google Chrome.");
}

const recognition = new SpeechRecognition();
recognition.lang = "en-IN";
recognition.continuous = false;

micBtn.addEventListener("click", () => {
  try {
    recognition.start();
    statusText.innerText = "🎧 Listening...";
  } catch (e) {
    console.log("Already listening");
  }
});

recognition.onresult = (event) => {
  const text = event.results[0][0].transcript;
  userText.innerText = text;
  processCommand(text.toLowerCase());
};

recognition.onerror = (event) => {
  statusText.innerText = "❌ Error: " + event.error;
};

function processCommand(cmd) {
  let reply = "Sorry, I did not understand.";

  if (cmd.includes("hello") || cmd.includes("hi")) {
    reply = "Hello, I am Radha.";
  }
  else if (cmd.includes("name")) {
    reply = "My name is Radha. Your assistant.";
  }
  else if (cmd.includes("youtube")) {
    reply = "Opening YouTube.";
    window.location.href = "https://www.youtube.com";
  }
  else if (cmd.includes("google")) {
    reply = "Opening Google.";
    window.location.href = "https://www.google.com";
  }
  else if (cmd.includes("time")) {
    reply = "Current time is " + new Date().toLocaleTimeString();
  }

  speak(reply);
}

function speak(text) {
  radhaText.innerText = text;
  let utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-IN";
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
  statusText.innerText = "🎤 Tap mic again";
}
