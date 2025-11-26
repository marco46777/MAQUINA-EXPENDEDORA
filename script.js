//======== VOZ ======
window.addEventListener('load', () => {
  const mensaje = "Bienvenido a la máquina expendedora, de la tienda Yoroz donde puedes comprar tus chuches preferidos";
  const speech = new SpeechSynthesisUtterance(mensaje);
  speech.lang = 'es-CO';
  speech.rate = 1;
  speech.pitch = 1;
  window.speechSynthesis.speak(speech);
});

// ====== PRODUCTOS ======
const PRODUCTS = [
  { id: 1, name: "Botella de Agua", price: 800, img: "/imagen/botella.png", stock: 5 },
  { id: 2, name: "Gaseosa Coca-Cola", price: 1500, img: "/imagen/cola.png", stock: 4 },
  { id: 3, name: "De Todito", price: 2700, img: "/imagen/detodito.png", stock: 3 },
  { id: 4, name: "Margarita Mayonesa", price: 2200, img: "/imagen/margarita.png", stock: 6 },
  { id: 5, name: "Doritos", price: 2400, img: "/imagen/dorito.png", stock: 5 },
  { id: 6, name: "Jumbo", price: 2000, img: "/imagen/jumbo.png", stock: 5 },
  { id: 7, name: "Bonyourt", price: 4500, img: "/imagen/bonyurt.png", stock: 4 },
  { id: 8, name: "Gomitas", price: 2000, img: "/imagen/gomitas.png", stock: 5 },
  { id: 9, name: "Brownie", price: 2300, img: "/imagen/brow.png", stock: 4 },
  { id: 10, name: "Jugo Hit", price: 3300, img: "/imagen/HIT.png", stock: 6 },
  { id: 11, name: "Gol", price: 1800, img: "/imagen/Gol.png", stock: 8 },
  { id: 12, name: "Chocolatina Jet", price: 1300, img: "/imagen/jet.png", stock: 4 },
];

const STATES = { IDLE: "IDLE", HAS_CREDIT: "HAS_CREDIT", DISPENSING: "DISPENSING" };

let state = STATES.IDLE;
let balance = 0;
let selected = null;
let inputBuffer = "";

// DOM
const productsDiv = document.getElementById("products");
const balanceLabel = document.getElementById("balance");
const message = document.getElementById("message");
const stateLabel = document.getElementById("stateLabel");

function renderProducts() {
  productsDiv.innerHTML = "";
  PRODUCTS.forEach((p) => {
    const div = document.createElement("div");
    div.className = "product";
    div.dataset.id = p.id; // ⭐ NECESARIO PARA EL BRILLO
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div class="id">#${p.id}</div>
      <div>${p.name}</div>
      <div class="price">$${p.price.toLocaleString("es-CO")}</div>
      <div class="muted">Stock: ${p.stock}</div>
    `;
    productsDiv.appendChild(div);
  });
}

// ⭐ FUNCIÓN PARA HACER BRILLAR EL PRODUCTO SELECCIONADO
function highlightSelectedProduct(id) {
  document.querySelectorAll(".product").forEach(p => {
    p.classList.remove("selected");
  });

  const prod = document.querySelector(`.product[data-id="${id}"]`);
  if (prod) prod.classList.add("selected");
}

function updateMessage(text) {
  let qNumber = 0;

  if (balance <= 0) {
    qNumber = 0;
  } else if (balance === 5000) {
    qNumber = 30;
  } else {
    qNumber = Math.floor((balance / 5000) * 29) + 1;
  }

  message.innerHTML = `
    Estado: <span id="stateLabel">${state}</span><br>
    Estado: <span style="font-weight:bold;">Q${qNumber}</span><br>
    ${text}
  `;
}

// Insertar monedas o billetes
document.querySelectorAll(".coin").forEach((btn) => {
  btn.addEventListener("click", () => {

    const amount = parseFloat(btn.dataset.amount) * 1000;

    if (!selected) {
      updateMessage("Seleccione un producto antes de ingresar dinero.");
      return;
    }

    if (balance + amount > 5000) {
      updateMessage(`Límite máximo permitido: $5.000. No puede ingresar más dinero.`);
      return;
    }

    balance += amount;
    balanceLabel.textContent = `$${balance.toLocaleString("es-CO")}`;
    transitionTo(STATES.HAS_CREDIT);

    let soundFile = btn.dataset.amount === "2" ? '/mp3/sonido2.m4a' : '/mp3/sonido1.m4a';
    const sound = new Audio(soundFile);
    sound.play();

    if (balance === selected.price) {
      updateMessage(`Saldo completo. Ya puede comprar ${selected.name}.`);
    } else {
      updateMessage(`Insertó $${amount.toLocaleString("es-CO")}. Saldo: $${balance.toLocaleString("es-CO")}`);
    }
  });
});

// Teclado
document.querySelectorAll(".num").forEach((btn) => {
  btn.addEventListener("click", () => {
    inputBuffer += btn.textContent;

    const btnSound = new Audio('/mp3/boton.m4a');
    btnSound.play();

    const id = parseInt(inputBuffer);

    if (!/^[0-9]+$/.test(inputBuffer)) {
      updateMessage("Formato de código no válido.");
      return;
    }

    if (id > 0 && id <= PRODUCTS.length) {
      selected = PRODUCTS.find((p) => p.id === id);
      updateMessage(`Seleccionado: ${selected.name} — Precio: $${selected.price.toLocaleString("es-CO")}`);

      highlightSelectedProduct(selected.id); // ⭐ SE ACTIVA EL BRILLO
    } else {
      updateMessage("Código de producto fuera de rango.");
    }
  });
});

document.getElementById("borrar").addEventListener("click", () => {
  inputBuffer = "";
  selected = null;
  balance = 0;
  balanceLabel.textContent = "$0";
  updateMessage("Selección borrada.");
});

// Confirmar ingreso
document.getElementById("ingresar").addEventListener("click", () => {
  if (!selected) return updateMessage("Seleccione un producto con el teclado numérico.");
  updateMessage(`Producto confirmado: ${selected.name}`);
});

// Comprar
document.getElementById("buyBtn").addEventListener("click", () => {
  if (!selected) return updateMessage("Seleccione un producto primero.");
  if (balance < selected.price) return updateMessage("Saldo insuficiente.");
  if (selected.stock <= 0) return updateMessage("Producto agotado.");
  dispense(selected);
});

// Cancelar
document.getElementById("cancelBtn").addEventListener("click", () => {
  if (balance > 0) {
    updateMessage(`Compra cancelada. Dinero devuelto: $${balance.toLocaleString("es-CO")}.`);
    balance = 0;
    balanceLabel.textContent = "$0";
  }
  selected = null;
  transitionTo(STATES.IDLE);
});

// DISPENSAR
function dispense(product) {
  transitionTo(STATES.DISPENSING);

  const dispenseSound = new Audio('/mp3/sonido 3.m4a');
  dispenseSound.play();

  product.stock--;
  renderProducts();

  updateMessage(`Dispensando ${product.name}...`);

  setTimeout(() => {
    balance -= product.price;
    balanceLabel.textContent = `$${balance.toLocaleString("es-CO")}`;

    updateMessage(`Entregado ${product.name}. Saldo restante: $${balance.toLocaleString("es-CO")}.`);

    inputBuffer = "";
    selected = null;

    transitionTo(STATES.IDLE);

  }, 1200);
}

// Transición de estados
function transitionTo(newState) {
  state = newState;
  stateLabel.textContent = newState;

  document.querySelectorAll(".state").forEach(c => c.classList.remove("active"));

  if (newState === STATES.IDLE)
    document.querySelector("#s_IDLE .state").classList.add("active");

  else if (newState === STATES.HAS_CREDIT)
    document.querySelector("#s_HAS .state").classList.add("active");

  else if (newState === STATES.DISPENSING)
    document.querySelector("#s_DISP .state").classList.add("active");
}

renderProducts();
transitionTo(STATES.IDLE);
