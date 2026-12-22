const root = document.documentElement;
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1600);
}

function hexToRgb(hex) {
  const value = hex.replace("#", "");
  return [
    parseInt(value.slice(0, 2), 16),
    parseInt(value.slice(2, 4), 16),
    parseInt(value.slice(4, 6), 16)
  ].join(", ");
}

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((nav) => nav.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach((tab) => tab.classList.remove("active"));
    item.classList.add("active");
    document.getElementById(item.dataset.tab).classList.add("active");
    document.getElementById("page-title").textContent =
      item.textContent.trim().replace(/^[^A-Za-zÀ-ÿ]+/, "");
  });
});

document.querySelectorAll(".switch").forEach((toggle) => {
  toggle.addEventListener("click", () => {
    toggle.classList.toggle("is-on");
    const isOn = toggle.classList.contains("is-on");
    toggle.setAttribute("aria-pressed", String(isOn));
    showToast(isOn ? "Opção ativada" : "Opção desativada");
  });
});

document.querySelectorAll(".color").forEach((color) => {
  color.addEventListener("click", () => {
    document.querySelectorAll(".color").forEach((item) => item.classList.remove("active"));
    color.classList.add("active");
    root.style.setProperty("--accent", color.dataset.color);
    root.style.setProperty("--accent-rgb", hexToRgb(color.dataset.color));
  });
});

function bindRange(id, valueId, suffix, cssVariable, transform) {
  const range = document.getElementById(id);
  const value = document.getElementById(valueId);
  if (!range) return;
  const update = () => {
    const percent = ((range.value - range.min) / (range.max - range.min)) * 100;
    range.style.setProperty("--range", `${percent}%`);
    value.textContent = `${range.value}${suffix}`;
    if (cssVariable) root.style.setProperty(cssVariable, transform ? transform(range.value) : range.value);
  };
  range.addEventListener("input", update);
  update();
}

bindRange("opacity-range", "opacity-value", "%", "--opacity", (value) => Number(value) / 100);
bindRange("brightness-range", "brightness-value", "%", null);
bindRange("fov-range", "fov-value", "°");
bindRange("sensitivity-range", "sensitivity-value", "%");
bindRange("aim-range", "aim-value", "%");

document.getElementById("animate-button").addEventListener("click", (event) => {
  const preview = document.querySelector(".preview");
  preview.classList.toggle("animate");
  event.target.textContent = preview.classList.contains("animate") ? "Parar" : "Animar";
});

const powerButton = document.getElementById("power-button");
powerButton.addEventListener("click", () => {
  powerButton.classList.toggle("off");
  const isOn = !powerButton.classList.contains("off");
  powerButton.setAttribute("aria-pressed", String(isOn));
  document.getElementById("power-label").textContent = isOn ? "ATIVO" : "OFF";
  showToast(isOn ? "Painel ativado" : "Painel desativado");
});

document.getElementById("reset-button").addEventListener("click", () => {
  root.style.setProperty("--accent", "#7c4dff");
  root.style.setProperty("--accent-rgb", "124, 77, 255");
  root.style.setProperty("--opacity", ".82");
  document.querySelectorAll(".color").forEach((item, index) => item.classList.toggle("active", index === 0));
  document.getElementById("opacity-range").value = 82;
  document.getElementById("brightness-range").value = 68;
  document.getElementById("fov-range").value = 72;
  document.getElementById("sensitivity-range").value = 45;
  document.querySelectorAll('input[type="range"]').forEach((range) => range.dispatchEvent(new Event("input")));
  showToast("Valores redefinidos");
});

const keyScreen = document.getElementById("key-screen");
const keyInput = document.getElementById("key-input");
const keyError = document.getElementById("key-error");
const launcherBubble = document.getElementById("launcher-bubble");
const xitWindow = document.getElementById("xit-window");

document.getElementById("key-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (keyInput.value.trim().toUpperCase() !== "J7") {
    keyError.textContent = "Chave de demonstração inválida.";
    keyInput.setAttribute("aria-invalid", "true");
    keyInput.focus();
    return;
  }
  keyError.textContent = "";
  keyInput.removeAttribute("aria-invalid");
  keyScreen.classList.add("is-hidden");
  launcherBubble.hidden = false;
});

keyInput.addEventListener("input", () => {
  keyError.textContent = "";
  keyInput.removeAttribute("aria-invalid");
});

launcherBubble.addEventListener("click", () => {
  xitWindow.hidden = false;
  launcherBubble.hidden = true;
});

document.getElementById("xit-close").addEventListener("click", () => {
  xitWindow.hidden = true;
  launcherBubble.hidden = false;
});

document.querySelectorAll(".xit-nav").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".xit-nav").forEach((nav) => nav.classList.remove("active"));
    document.querySelectorAll(".xit-tab").forEach((tab) => tab.classList.remove("active"));
    item.classList.add("active");
    document.getElementById(`xit-${item.dataset.xitTab}`).classList.add("active");
    document.getElementById("xit-title").textContent = {
      aim: "Assistência de mira",
      visuals: "Elementos visuais",
      movement: "Movimento e extras",
      packs: "Packs de sensibilidade"
    }[item.dataset.xitTab];
  });
});

document.querySelectorAll(".xit-toggle").forEach((toggle) => {
  toggle.addEventListener("click", () => {
    toggle.classList.toggle("is-on");
    toggle.setAttribute("aria-pressed", String(toggle.classList.contains("is-on")));
  });
});

const xitFov = document.getElementById("xit-fov");
const xitFovValue = document.getElementById("xit-fov-value");
xitFov.addEventListener("input", () => {
  const percent = ((xitFov.value - xitFov.min) / (xitFov.max - xitFov.min)) * 100;
  xitFov.style.setProperty("--xit-range", `${percent}%`);
  xitFovValue.textContent = `${xitFov.value}%`;
});
xitFov.dispatchEvent(new Event("input"));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !xitWindow.hidden) {
    xitWindow.hidden = true;
    launcherBubble.hidden = false;
  }
});
