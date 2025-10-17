function showSection(id) {
  document.querySelectorAll('.card').forEach(sec => sec.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

function addStudent() {
  const name = document.getElementById("studentName").value.trim();
  const id = document.getElementById("studentID").value.trim();
  if (!name || !id) return alert("Please enter valid details.");

  const row = `<tr><td>${name}</td><td>${id}</td><td>0%</td><td>Unpaid</td><td><button onclick="removeRow(this)">🗑️</button></td></tr>`;
  document.querySelector("#studentTable tbody").insertAdjacentHTML("beforeend", row);
  closeModal("addStudentModal");
}

function removeRow(btn) { btn.closest("tr").remove(); }

function addTeacher() {
  const name = document.getElementById("teacherName").value.trim();
  const sub = document.getElementById("teacherSubject").value.trim();
  if (!name || !sub) return alert("Please fill both fields.");

  const li = `<li>${name} - ${sub} <button onclick="removeListItem(this)">🗑️</button></li>`;
  document.getElementById("teacherList").insertAdjacentHTML("beforeend", li);
  closeModal("addTeacherModal");
}

function removeListItem(btn) { btn.parentElement.remove(); }

function addMaterial() {
  const mat = document.getElementById("materialName").value.trim();
  if (!mat) return alert("Enter material name.");

  const li = `<li>${mat} <button onclick="removeListItem(this)">🗑️</button></li>`;
  document.getElementById("materialList").insertAdjacentHTML("beforeend", li);
  closeModal("addMaterialModal");
}

function changeTheme(color) {
  document.body.style.background = `linear-gradient(135deg, ${color}, #000)`;
}

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
}

// Chart Initialization
document.addEventListener("DOMContentLoaded", () => {
  const ctx1 = document.getElementById('attendanceChart');
  new Chart(ctx1, {
    type: 'line',
    data: {
      labels: ['Mon','Tue','Wed','Thu','Fri'],
      datasets: [{
        label: 'Attendance %',
        data: [90,85,88,92,95],
        borderColor: '#fff',
        backgroundColor: 'rgba(255,255,255,0.2)',
        fill: true,
        tension: 0.4
      }]
    },
    options: { plugins: { legend: { display: false } } }
  });

  const ctx2 = document.getElementById('paymentChart');
  new Chart(ctx2, {
    type: 'doughnut',
    data: {
      labels: ['Paid','Unpaid'],
      datasets: [{
        data: [110,10],
        backgroundColor: ['#4CAF50','#F44336']
      }]
    }
  });

  const ctx3 = document.getElementById('growthChart');
  new Chart(ctx3, {
    type: 'bar',
    data: {
      labels: ['Jan','Feb','Mar','Apr','May'],
      datasets: [{
        label: 'New Students',
        data: [10,15,20,25,30],
        backgroundColor: '#fff'
      }]
    },
    options: { plugins: { legend: { display: false } } }
  });
});
