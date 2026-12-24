const dialog = document.getElementById("my-dialog");
const scheduleDialog = document.getElementById("schedule-dialog");
const btnNav = document.querySelector(".btn-mobile-nav");
const headerEl = document.querySelector(".section-header");
const navLink= document.querySelectorAll('.nav-link')



btnNav.addEventListener("click", function () {
  headerEl.classList.toggle("nav-open");
});

 for (const navL of navLink) {
      navL.addEventListener('click', () => {
         headerEl.classList.remove("nav-open");
      })
 }; 



 document.querySelector(".btn-hero").addEventListener("click", function () {
  dialog.showModal();
});
   
document.querySelector(".btn-start").addEventListener("click", function () {
scheduleDialog.showModal();
});  


document.getElementById("close-btn").addEventListener("click", function () {
  dialog.close();
});

document.getElementById("schedule-close-btn").addEventListener("click", function () {
  scheduleDialog.close();
});

function resetDialog() {
  const old = dialog.querySelector(".confirm-text, .confirm-text--error");
  if (old) old.remove();
}


function showMessage(html,className) {
  resetDialog();
  const p = document.createElement("p");
  p.innerHTML = html;
 p.classList.add(className);
  dialog.appendChild(p);
}

function clearFields() {
  dialog.querySelectorAll("input").forEach(function (input) {
    input.value = "";
  });
  dialog.querySelector('select').value=""
}

[dialog, scheduleDialog].forEach(function (d) {
  d.addEventListener("click", function (event) {
    if (event.target === d) d.close();
  });
});


document.getElementById("confirm-btn").addEventListener("click", function () {
  const name = document.getElementById("name").value.trim();
const phone = document.getElementById("phone").value.trim();
const service = document.getElementById("service-select").value;
if (name === "" || phone === "" || service === "") {
  showMessage("أملأ الخانات رجاءً",'confirm-text--error');
} else {
  showMessage('<ion-icon class="icon-check" name="checkmark-circle"></ion-icon>تم استلام طلبك، سنتواصل معك قريباً','confirm-text');
} 
});


dialog.addEventListener("close", function () {
  resetDialog();
  clearFields();
});
