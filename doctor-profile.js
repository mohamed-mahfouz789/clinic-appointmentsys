
const params = new URLSearchParams(window.location.search);
let currentDoc = DOCTORS.find(d => d.id == params.get("id")) || DOCTORS[0];
let selectedDate = "";
let selectedTime = "";

const DATES = ["Tomorrow, 27 Nov", "Sat, 28 Nov", "Sun, 29 Nov", "Mon, 30 Nov", "Tue, 1 Dec"];
const REGULAR_SLOTS = ["10:00 AM", "11:30 AM", "01:00 PM", "04:00 PM", "05:30 PM"];
const URGENT_SLOTS = ["08:30 PM", "09:30 PM"];

// تعبئة قائمة اختيار الدكتور
const docSel = document.getElementById("docSel");
docSel.innerHTML = DOCTORS.map(d => `<option value="${d.id}">${d.name} – ${d.specialty}</option>`).join("");
docSel.onchange = (e) => {
  currentDoc = DOCTORS.find(d => d.id == e.target.value);
  renderProfile();
};

function renderProfile() {
  docSel.value = currentDoc.id;
  document.getElementById("av").textContent = currentDoc.name.split(" ")[1][0];
  document.getElementById("name").textContent = currentDoc.name;
  document.getElementById("spec").textContent = currentDoc.specialty;
  document.getElementById("stars").textContent = "★★★★★";
  document.getElementById("rev").textContent = `${currentDoc.rating} (${currentDoc.reviews} reviews)`;
  document.getElementById("bio").textContent = currentDoc.bio;
  document.getElementById("hours").textContent = currentDoc.hours;
  document.getElementById("area").textContent = currentDoc.area;
  document.getElementById("fee").textContent = `${currentDoc.fee} EGP`;

  // رسم الأيام
  const datesDiv = document.getElementById("dates");
  datesDiv.innerHTML = "";
  DATES.forEach(d => {
    const btn = document.createElement("button");
    btn.className = "chip";
    btn.textContent = d;
    btn.onclick = () => {
      selectedDate = d;
      document.querySelectorAll("#dates .chip").forEach(c => c.classList.remove("sel"));
      btn.classList.add("sel");
      renderSlots();
    };
    datesDiv.appendChild(btn);
  });

  renderSlots();
}

function renderSlots() {
  const slotsDiv = document.getElementById("slots");
  const isUrgent = document.getElementById("urgent").checked;
  const times = isUrgent ? REGULAR_SLOTS.concat(URGENT_SLOTS) : REGULAR_SLOTS;

  slotsDiv.innerHTML = "";
  times.forEach((t, index) => {
    const btn = document.createElement("button");
    btn.className = "slot";
    btn.textContent = t;
    if (index === 2) btn.disabled = true; // ميعاد واحد مقفول كشكل تجريبي
    btn.onclick = () => {
      selectedTime = t;
      document.querySelectorAll("#slots .slot").forEach(s => s.classList.remove("sel"));
      btn.classList.add("sel");
    };
    slotsDiv.appendChild(btn);
  });
}

document.getElementById("urgent").onchange = renderSlots;

// تأكيد الحجز
document.getElementById("confirm").onclick = () => {
  const err = document.getElementById("err");
  const reason = document.getElementById("reason").value.trim();

  if (!selectedDate || !selectedTime || !reason) {
    err.textContent = "Please select a date, time slot, and enter your reason.";
    err.classList.remove("hidden");
    return;
  }

  err.classList.add("hidden");
  document.getElementById("sum").innerHTML = `<b>${currentDoc.name}</b> (${currentDoc.specialty})<br>${selectedDate} at ${selectedTime}`;
  document.getElementById("form").classList.add("hidden");
  document.getElementById("done").classList.remove("hidden");
};

renderProfile();