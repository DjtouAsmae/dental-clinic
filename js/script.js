
const ORDERS_STORAGE_KEY = "ibtisama-orders";

const dialog = document.getElementById("my-dialog");
const scheduleDialog = document.getElementById("schedule-dialog");
const btnNav = document.querySelector(".btn-mobile-nav");
const headerEl = document.querySelector(".section-header");
const navLinks= document.querySelectorAll('.nav-link'); 
const btnHero = document.querySelector(".btn-hero");
const btnStart = document.querySelector(".btn-start")
const confirmBtn = document.getElementById("confirm-btn");
const closeBtn=  document.getElementById("close-btn");
const scheduleCloseBtn =  document.getElementById("schedule-close-btn")



let orders = loadStorageArray();
// الدوال
function loadStorageArray() {
  try {
    const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!saved) return [];

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function resetDialog() {
  const old = dialog.querySelector(".confirm-text, .confirm-text--error");
  if (old) old.remove();
}

function showMessage(text, className, { withCheck = false } = {}) {
  resetDialog();
  const p = document.createElement("p");
  p.classList.add(className);
  if (withCheck) {
    const icon = document.createElement("ion-icon");
    icon.className = "icon-check";
    icon.setAttribute("name", "checkmark-circle");
    icon.setAttribute("aria-hidden", "true");
    p.append(icon);
  }
  p.append(document.createTextNode(text));
  dialog.appendChild(p);
}

function clearFields() {
  dialog.querySelectorAll("input").forEach(function (input) {
    input.value = "";
  });
  dialog.querySelector('select').value=""
}

function setMobileNavOpen(open, { restoreFocus = false } = {}) {
  headerEl?.classList.toggle("nav-open", open);
  btnNav?.setAttribute("aria-expanded", String(open));

  if (!open && restoreFocus) {
    btnNav?.focus();
  }
}

//  الأحداث

btnNav?.addEventListener("click", () => {
  const nextState = !headerEl?.classList.contains("nav-open");
  setMobileNavOpen(nextState);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMobileNavOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  if (headerEl?.classList.contains("nav-open")) {
    setMobileNavOpen(false, { restoreFocus: true });
  }
});


 btnHero.addEventListener("click", function () {
  dialog.showModal();
});
   
btnStart.addEventListener("click", function () {
scheduleDialog.showModal();
});  

[dialog, scheduleDialog].forEach(function (d) {
  d.addEventListener("click", function (event) {
    if (event.target === d) d.close();
  });
});


closeBtn.addEventListener("click", function () {
  dialog.close();
});

scheduleCloseBtn.addEventListener("click", function () {
  scheduleDialog.close();
});


confirmBtn.addEventListener("click", () => {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service-select").value;

  if (name === "" || phone === "" || service === "") {
    showMessage("أملأ الخانات رجاءً", "confirm-text--error");
    return;
  }

  const order = {
    id: crypto.randomUUID(),
    customer: { name, phone, service },
    createdAt: new Date().toISOString(),
  };

  orders.push(order);

  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    showMessage("تم استلام طلبك، سنتواصل معك قريباً", "confirm-text", {
      withCheck: true,
    });
  } catch {
    orders.pop();
    showMessage(
      "تم تسجيل الطلب في الجلسة الحالية، لكن تعذّر حفظه في المتصفح (قد تكون المساحة ممتلئة أو التخزين محظوراً).",
      "confirm-text--error"
    );
  }
});


dialog.addEventListener("close", function () {
  resetDialog();
  clearFields();
});