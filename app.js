
const DOCTORS = [
  { id: 1, name: "Dr. Sarah Mahmoud", specialty: "Dentistry", fee: 300, rating: 4.9, reviews: 124, experience: "8 Years", nextSlot: "Today, 4:00 PM", hours: "10:00 AM – 6:00 PM", area: "Nasr City", bio: "Cosmetic dentistry & painless treatments." },
  { id: 2, name: "Dr. Omar Khaled", specialty: "Cardiology", fee: 450, rating: 4.8, reviews: 98, experience: "12 Years", nextSlot: "Tomorrow, 11:00 AM", hours: "11:00 AM – 7:00 PM", area: "Maadi", bio: "Preventive heart care & hypertension specialist." },
  { id: 3, name: "Dr. Nadia Youssef", specialty: "Dermatology", fee: 350, rating: 4.7, reviews: 86, experience: "6 Years", nextSlot: "Today, 6:30 PM", hours: "12:00 PM – 8:00 PM", area: "Heliopolis", bio: "Clinical dermatology & skin rejuvenation." },
  { id: 4, name: "Dr. Tarek Mansour", specialty: "Pediatrics", fee: 250, rating: 4.9, reviews: 150, experience: "10 Years", nextSlot: "Tomorrow, 2:00 PM", hours: "9:00 AM – 5:00 PM", area: "Dokki", bio: "Newborn care & child nutrition specialist." },
  { id: 5, name: "Dr. Mona Adel", specialty: "Dentistry", fee: 320, rating: 4.6, reviews: 64, experience: "5 Years", nextSlot: "Today, 7:00 PM", hours: "1:00 PM – 9:00 PM", area: "Sheikh Zayed", bio: "Orthodontics & pediatric dentistry." },
  { id: 6, name: "Dr. Karim Nabil", specialty: "Orthopedics", fee: 400, rating: 4.8, reviews: 112, experience: "14 Years", nextSlot: "Thursday, 1:00 PM", hours: "10:00 AM – 6:00 PM", area: "New Cairo", bio: "Sports injuries & joint pain specialist." }
];

/* =========================================
   2. صفحة Login & Register (index.html)
   ========================================= */
const loginTabBtn = document.getElementById("loginTabBtn");
const registerTabBtn = document.getElementById("registerTabBtn");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

if (loginTabBtn && registerTabBtn) {
  loginTabBtn.onclick = () => {
    loginTabBtn.classList.add("active");
    registerTabBtn.classList.remove("active");
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
  };

  registerTabBtn.onclick = () => {
    registerTabBtn.classList.add("active");
    loginTabBtn.classList.remove("active");
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
  };

  loginForm.onsubmit = (e) => {
    e.preventDefault();
    const role = document.getElementById("userRole").value;
    if (role === "patient") window.location.href = "dashboard.html";
    else if (role === "doctor") window.location.href = "doctor-dashboard.html";
    else window.location.href = "admin-dashboard.html";
  };

  registerForm.onsubmit = (e) => {
    e.preventDefault();
    alert("Account created successfully!");
    window.location.href = "dashboard.html";
  };
}

/* =========================================
   3. لوحة تحكم المريض والبحث (dashboard.html)
   ========================================= */
const doctorsGrid = document.getElementById("doctorsGrid");
const searchInput = document.getElementById("searchInput");
const specialtyFilter = document.getElementById("specialtyFilter");

if (doctorsGrid) {
  function renderDoctors(list) {
    doctorsGrid.innerHTML = "";
    document.getElementById("doctorCount").textContent = list.length;

    if (list.length === 0) {
      doctorsGrid.innerHTML = `<p style="color:#64748b; grid-column:1/-1; text-align:center;">No doctors found.</p>`;
      return;
    }

    list.forEach((doc) => {
      const initials = doc.name.replace("Dr. ", "").split(" ").map(n => n[0]).join("");
      doctorsGrid.innerHTML += `
        <div class="doctor-card">
          <div>
            <div class="doc-header">
              <div class="doc-avatar">${initials}</div>
              <div>
                <h3 style="font-size: 17px;">${doc.name}</h3>
                <span class="badge">${doc.specialty}</span>
              </div>
            </div>
            <div class="doc-details">
              <p><strong>Experience:</strong> ${doc.experience} &bull; ⭐ ${doc.rating}</p>
              <p><strong>Fee:</strong> ${doc.fee} EGP</p>
              <p><strong>Next Slot:</strong> <span style="color:#10b981; font-weight:600;">${doc.nextSlot}</span></p>
            </div>
          </div>
          <div class="doc-actions">
            <a href="doctor-profile.html?id=${doc.id}" class="btn btn-outline">Profile</a>
            <a href="doctor-profile.html?id=${doc.id}" class="btn btn-primary">Book Slot</a>
          </div>
        </div>
      `;
    });
  }

  function filterDoctors() {
    const text = searchInput.value.toLowerCase();
    const spec = specialtyFilter.value;
    const result = DOCTORS.filter(d =>
      d.name.toLowerCase().includes(text) && (spec === "all" || d.specialty === spec)
    );
    renderDoctors(result);
  }

  searchInput.oninput = filterDoctors;
  specialtyFilter.onchange = filterDoctors;
  renderDoctors(DOCTORS);
}