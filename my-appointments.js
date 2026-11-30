
let appointments = [
  { id: 1, doctor: "Dr. Sarah Mahmoud", specialty: "Dentistry", date: "Sat, 28 Nov", time: "04:00 PM", reason: "Routine dental checkup", status: "Scheduled" },
  { id: 2, doctor: "Dr. Omar Khaled", specialty: "Cardiology", date: "Tue, 1 Dec", time: "11:30 AM", reason: "Heart checkup", status: "Scheduled" },
  { id: 3, doctor: "Dr. Nadia Youssef", specialty: "Dermatology", date: "Mon, 16 Nov", time: "01:00 PM", reason: "Skin consultation", status: "Completed" }
];

let currentFilter = "All";
let activeAppt = null;

// زراير قفل النوافذ
document.querySelectorAll("[data-close]").forEach(btn => {
  btn.onclick = () => btn.closest("dialog").close();
});

// رسم تابات الفلترة
function renderTabs() {
  const tabs = document.getElementById("tabs");
  tabs.innerHTML = "";
  ["All", "Scheduled", "Completed", "Cancelled"].forEach(status => {
    const btn = document.createElement("button");
    btn.className = "chip" + (currentFilter === status ? " sel" : "");
    btn.textContent = status;
    btn.onclick = () => {
      currentFilter = status;
      renderTabs();
      renderList();
    };
    tabs.appendChild(btn);
  });
}

// رسم الكروت
function renderList() {
  const listDiv = document.getElementById("list");
  const filtered = appointments.filter(a => currentFilter === "All" || a.status === currentFilter);

  listDiv.innerHTML = filtered.map(a => `
    <article class="card appt">
      <div>
        <span class="badge ${a.status}">${a.status}</span>
        <h3 style="margin-top:8px;">${a.doctor}</h3>
        <p class="muted">${a.specialty} · ${a.date} at ${a.time}</p>
        <p style="margin-top:4px;">${a.reason}</p>
      </div>
      <div class="acts">
        ${a.status === "Scheduled" ? `
          <button class="btn ghost sm" onclick="openReschedule(${a.id})">Reschedule</button>
          <button class="btn danger sm" onclick="openCancel(${a.id})">Cancel</button>
        ` : ""}
      </div>
    </article>
  `).join("");
}

// 1. الإلغاء
function openCancel(id) {
  activeAppt = appointments.find(a => a.id === id);
  document.getElementById("cInfo").textContent = `${activeAppt.doctor} · ${activeAppt.date} at ${activeAppt.time}`;
  document.getElementById("dCancel").showModal();
}
document.getElementById("cYes").onclick = () => {
  activeAppt.status = "Cancelled";
  document.getElementById("dCancel").close();
  renderList();
};

// 2. إعادة الجدولة
function openReschedule(id) {
  activeAppt = appointments.find(a => a.id === id);
  document.getElementById("rInfo").textContent = `${activeAppt.doctor} (Currently: ${activeAppt.date})`;
  document.getElementById("rDates").innerHTML = `<button class="chip sel">Wed, 2 Dec</button><button class="chip">Thu, 3 Dec</button>`;
  document.getElementById("rSlots").innerHTML = `<button class="slot sel">11:30 AM</button><button class="slot">04:00 PM</button>`;
  document.getElementById("dRes").showModal();
}
document.getElementById("rYes").onclick = () => {
  activeAppt.date = "Wed, 2 Dec";
  activeAppt.time = "11:30 AM";
  document.getElementById("dRes").close();
  renderList();
};

renderTabs();
renderList();