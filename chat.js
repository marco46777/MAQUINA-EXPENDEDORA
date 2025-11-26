function openChat() {
      document.getElementById("chat-icon").style.display = "none";
    document.getElementById("chat-box").style.display = "flex";
  const messagesDiv = document.getElementById("messages");
  messagesDiv.innerHTML = "";
  
const container = document.createElement("div");

messagesDiv.appendChild(container);
  function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  const textoPantalla = `
(${getCurrentTime()})
  
¡Bienvenido a la máquina Yoroz! 🤖
¿Perdido? Te explico rápido cómo funciona:

💰 Inserta dinero usando los billetes y monedas.
Tu saldo se convierte en un “estado Q”, que va desde Q0 hasta Q30.

Q0 → $0

Q1 a Q29 → aumentan según tu saldo

Q30 → solo cuando llegas a $5.000 exactos ✅

📌 Ejemplos reales según la conversión:

$100 → Q1

$200 → Q1

$500 → Q3

$2.000 → Q13

$4.700 → Q28

$4.800 → Q28

$4.900 → Q29

$5.000 → Q30 ✔️

🎯 Cuando tu saldo alcance el precio del producto, podrás comprarlo.

🧃 Productos disponibles:

Agua: $800

Coca-Cola: $1.500

De Todito: $2.700

Bonyourt: $4.500

y más…

⌨️ Escribe o selecciona el número del producto con el teclado numérico y listo. 😄
`;

  const textoVoz = `
Bienvenido a la máquina Yoroz.
¿Perdido? Te explico cómo funciona:

Inserta dinero con los billetes y monedas.
Tu saldo se convierte en un estado Q, desde Q cero hasta Q treinta.
Los estados Q suben progresivamente según el dinero ingresado,
y Q treinta solo se alcanza con cinco mil pesos exactos.

Por ejemplo:
cien pesos equivale a Q1,
doscientos pesos equivale a Q1,
quinientos pesos equivale a Q3,
dos mil pesos equivale a Q13,
cuatro mil setecientos pesos equivale a Q28,
cuatro mil novecientos pesos equivale a Q29,
cinco mil pesos equivale a Q30.

Cuando alcances el valor del producto, podrás comprarlo.

Productos disponibles:
Agua, ochocientos pesos.
Coca-Cola, mil quinientos pesos.
De Todito, dos mil setecientos pesos.
Bonyourt, cuatro mil quinientos pesos, y más.

Escribe o selecciona el número del producto con el teclado numérico y listo.
`;
  typeEffect(textoPantalla, messagesDiv, 25);
  speakText(textoVoz);
}

function speakText(text) {
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "es-CO";
  utterance.rate = 3;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function typeEffect(text, element, speed) {
  let i = 0;
  const textLength = text.length;
  element.innerHTML = "";
  const interval = setInterval(() => {
    if (i < textLength) {
      const char = text.charAt(i);
      element.innerHTML += char === "\n" ? "<br>" : char;
      i++;
      element.scrollTop = element.scrollHeight;
    } else {
      clearInterval(interval);
    }
  }, speed);
}


function closeChat() {
  window.speechSynthesis.cancel();
  document.getElementById("chat-box").style.display = "none";
}

function toggleMinimize() {
  const messagesDiv = document.getElementById("messages");
  messagesDiv.style.display =
    messagesDiv.style.display === "none" ? "block" : "none";
}

function toggleMaximize() {
  const chatBox = document.getElementById("chat-box");
  if (chatBox.classList.contains("maximized")) {
    chatBox.classList.remove("maximized");
    chatBox.style.width = "300px";
    chatBox.style.height = "400px";
  } else {
    chatBox.classList.add("maximized");
    chatBox.style.width = "600px";
    chatBox.style.height = "600px";
  }
}
