

// Typewriter effect for StudyBolt AI intro
const aiText = document.getElementById("aiText");
const message = "Hello 👋 I'm StudyBolt, your AI tutor that explains, not just teaches.";
let i = 0;

function typeWriter() {
  if (i < message.length) {
    aiText.innerHTML += message.charAt(i);
    i++;
    setTimeout(typeWriter, 60);
  }
}
typeWriter();

// Redirect to main dashboard after 6 seconds
setTimeout(() => {
  window.location.href = "language.html";
}, 6000);


