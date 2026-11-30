// =====================================
// DATA PEGAWAI DEMONSTRASI
// =====================================

const seedEmployees = [
  {nip:"SIM-1001",nama:"Andi Saputra",email:"andi@contoh.id",jabatan:"Analis",unit:"Pencegahan"},
  {nip:"SIM-1002",nama:"Siti Rahma",email:"siti@contoh.id",jabatan:"Administrasi",unit:"Sekretariat"},
  {nip:"SIM-1003",nama:"Budi Santoso",email:"budi@contoh.id",jabatan:"Staf",unit:"Pelayanan"},
  {nip:"SIM-1004",nama:"Dewi Anggraini",email:"dewi@contoh.id",jabatan:"Pengelola Data",unit:"Penindakan"},
  {nip:"SIM-1005",nama:"Rizky Pratama",email:"rizky@contoh.id",jabatan:"Koordinator",unit:"Pendidikan dan Peran Serta Masyarakat"},
  {nip:"SIM-1006",nama:"Nur Aisyah",email:"nur@contoh.id",jabatan:"Analis",unit:"Pencegahan"},
  {nip:"SIM-1007",nama:"Fajar Hidayat",email:"fajar@contoh.id",jabatan:"Administrasi",unit:"Sekretariat"},
  {nip:"SIM-1008",nama:"Rina Oktaviani",email:"rina@contoh.id",jabatan:"Staf",unit:"Pelayanan"},
  {nip:"SIM-1009",nama:"Dimas Firmansyah",email:"dimas@contoh.id",jabatan:"Pengelola Data",unit:"Penindakan"},
  {nip:"SIM-1010",nama:"Putri Maharani",email:"putri@contoh.id",jabatan:"Koordinator",unit:"Pendidikan dan Peran Serta Masyarakat"}
];

// =====================================
// DAFTAR JABATAN
// =====================================

const roles = [
  ["Analis","Mendukung analisis dan pengolahan informasi."],
  ["Administrasi","Mendukung kegiatan administrasi perkantoran."],
  ["Staf","Melaksanakan tugas operasional sesuai unit kerja."],
  ["Pengelola Data","Mengelola dan memutakhirkan data."],
  ["Koordinator","Mengkoordinasikan kegiatan dalam unit kerja."]
];

// =====================================
// PENYIMPANAN DATA
// =====================================

function loadData(key, defaultData) {
  try {
    return JSON.parse(localStorage.getItem(key)) || defaultData;
  } catch {
    return defaultData;
  }
}

let employees = loadData("sipeg_employees", seedEmployees);
let attendance = loadData("sipeg_attendance", []);

const $ = id => document.getElementById(id);

function saveData() {
  localStorage.setItem(
    "sipeg_employees",
    JSON.stringify(employees)
  );

  localStorage.setItem(
    "sipeg_attendance",
    JSON.stringify(attendance)
  );
}

// Mengamankan teks yang ditampilkan di HTML
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

// =====================================
// NAVIGASI MENU
// =====================================

function showPage(name) {

  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle(
      "active",
      page.id === "page-" + name
    );
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle(
      "active",
      link.dataset.page === name
    );
  });

  const titles = {
    dashboard: "Dashboard",
    pegawai: "Data Pegawai",
    jabatan: "Data Jabatan",
    kehadiran: "Kehadiran",
    laporan: "Laporan"
  };

  $("pageTitle").textContent = titles[name];

  renderAll();
}

// =====================================
// MODAL
// =====================================

function openModal(id) {
  $(id).classList.remove("hidden");
}

function closeModal(id) {
  $(id).classList.add("hidden");
}

// =====================================
// BIODATA PEGAWAI
// =====================================

function openEmployeeDetail(index) {

  const e = employees[index];

  if (!e) return;

  $("detailTitle").textContent =
    "Biodata Utuh — " + e.nama;

  $("detailContent").innerHTML = `

    <div class="profile-strip">

      <div class="profile-avatar">
        ${esc(e.nama.split(/\s+/).map(x => x[0]).slice(0,2).join("").toUpperCase())}
      </div>

      <div>
        <h3>${esc(e.nama)}</h3>

        <p>
          ID: ${esc(e.nip)}
          · NIP: ${esc(e.nip)}
        </p>

        <small>Foto profil belum diunggah</small>
      </div>

    </div>

    <table class="bio-table">

      <tbody>

        <tr>
          <th>ID PERSONIL</th>
          <td>${esc(e.nip)}</td>
        </tr>

        <tr>
          <th>NIP</th>
          <td>${esc(e.nip)}</td>
        </tr>

        <tr>
          <th>NAMA LENGKAP</th>
          <td>${esc(e.nama)}</td>
        </tr>

        <tr>
          <th>EMAIL</th>
          <td>${esc(e.email)}</td>
        </tr>

        <tr>
          <th>UNIT KERJA</th>
          <td>${esc(e.unit)}</td>
        </tr>

        <tr>
          <th>JABATAN</th>
          <td>${esc(e.jabatan)}</td>
        </tr>

        <tr>
          <th>STATUS</th>
          <td><span class="status status-hadir">Aktif</span></td>
        </tr>

      </tbody>
    </table>
  `;

  openModal("detailModal");
}

// =====================================
// DETAIL JABATAN
// =====================================

function openRoleDetail(name) {

  const role = roles.find(r => r[0] === name);

  const members = employees.filter(
    e => e.jabatan === name
  );

  $("detailTitle").textContent =
    "Detail Jabatan — " + name;

  $("detailContent").innerHTML = `

    <div class="profile-strip">

      <div class="profile-avatar">▤</div>

      <div>
        <h3>${esc(name)}</h3>
        <p>Jabatan dalam SIPEG</p>
        <small>${esc(role ? role[1] : "")}</small>
      </div>

    </div>

    <div class="role-summary">
      <b>${members.length}</b>
      <span>Pegawai pada jabatan ini</span>
    </div>

    <div class="table-wrap">

      <table>

        <thead>
          <tr>
            <th>NIP</th>
            <th>NAMA PEGAWAI</th>
            <th>UNIT KERJA</th>
            <th>AKSI</th>
          </tr>
        </thead>

        <tbody>

          ${
            members.map(e => {
              const i = employees.indexOf(e);

              return `
                <tr>
                  <td>${esc(e.nip)}</td>
                  <td>${esc(e.nama)}</td>
                  <td>${esc(e.unit)}</td>
                  <td>
                    <button
                      class="action-btn"
                      onclick="openEmployeeDetail(${i})">
                      Lihat Biodata
                    </button>
                  </td>
                </tr>
              `;
            }).join("")
            || `<tr><td colspan="4">Belum ada pegawai.</td></tr>`
          }

        </tbody>

      </table>

    </div>
  `;

  openModal("detailModal");
}

// =====================================
// DASHBOARD
// =====================================

function renderDashboard() {

  $("totalPegawai").textContent =
    employees.length;

  $("totalJabatan").textContent =
    new Set(employees.map(e => e.jabatan)).size;

  const today = new Date().toISOString().slice(0,10);

  $("totalHadir").textContent =
    attendance.filter(a =>
      a.tanggal === today &&
      a.status === "Hadir"
    ).length;

  $("dashboardRows").innerHTML =
    employees.slice(-5).reverse().map(e => {

      const i = employees.indexOf(e);

      return `
        <tr>
          <td>${esc(e.nip)}</td>
          <td>${esc(e.nama)}</td>
          <td>${esc(e.jabatan)}</td>
          <td>${esc(e.unit)}</td>
          <td>
            <button class="action-btn"
              onclick="openEmployeeDetail(${i})">
              View
            </button>
          </td>
        </tr>
      `;

    }).join("");
}

// =====================================
// TABEL PEGAWAI
// =====================================

function renderEmployees() {

  const query =
    ($("searchEmployee").value || "").toLowerCase();

  const filtered = employees
    .map((e, i) => ({...e, index:i}))
    .filter(e =>
      [
        e.nip,
        e.nama,
        e.email,
        e.unit,
        e.jabatan
      ].join(" ").toLowerCase().includes(query)
    );

  $("employeeRows").innerHTML =
    filtered.map(e => `

      <tr>
        <td>${esc(e.nip)}</td>
        <td><b>${esc(e.nama)}</b></td>
        <td>${esc(e.email)}</td>
        <td>${esc(e.jabatan)}</td>
        <td>${esc(e.unit)}</td>

        <td>

          <button class="action-btn"
            onclick="openEmployeeDetail(${e.index})">
            View
          </button>

          <button class="action-btn"
            onclick="editEmployee(${e.index})">
            Edit
          </button>

          <button class="action-btn delete"
            onclick="deleteEmployee(${e.index})">
            Hapus
          </button>

        </td>
      </tr>

    `).join("") ||
    `<tr><td colspan="6">Data tidak ditemukan.</td></tr>`;
}

// =====================================
// TABEL JABATAN
// =====================================

function renderRoles() {

  $("roleGrid").innerHTML = roles.map(([name, desc]) => `

    <button class="role-card"
      onclick="openRoleDetail('${name}')">

      <span class="role-icon">▤</span>

      <b>${esc(name)}</b>

      <p>${esc(desc)}</p>

      <small>
        ${employees.filter(e => e.jabatan === name).length}
        pegawai · Klik untuk detail →
      </small>

    </button>

  `).join("");
}

// =====================================
// TAMBAH PEGAWAI
// =====================================

function openEmployeeForm() {

  $("employeeForm").reset();

  $("editIndex").value = "";

  $("employeeFormTitle").textContent =
    "Tambah Pegawai";

  openModal("employeeModal");
}

// =====================================
// EDIT PEGAWAI
// =====================================

function editEmployee(index) {

  const e = employees[index];

  $("editIndex").value = index;

  $("employeeFormTitle").textContent =
    "Edit Pegawai";

  $("nip").value = e.nip;
  $("nama").value = e.nama;
  $("email").value = e.email;
  $("jabatanSelect").value = e.jabatan;
  $("unit").value = e.unit;

  openModal("employeeModal");
}

// =====================================
// HAPUS PEGAWAI
// =====================================

function deleteEmployee(index) {

  if (confirm("Apakah Anda yakin ingin menghapus pegawai ini?")) {

    employees.splice(index, 1);

    saveData();

    renderAll();
  }
}

// =====================================
// KEHADIRAN
// =====================================

function renderAttendance() {

  $("attendanceRows").innerHTML =
    attendance.slice().sort((a,b) =>
      b.tanggal.localeCompare(a.tanggal)
    ).map(a => `

      <tr>
        <td>${esc(a.tanggal)}</td>
        <td>${esc(a.nama)}</td>
        <td>
          <span class="status status-${a.status.toLowerCase()}">
            ${esc(a.status)}
          </span>
        </td>
      </tr>

    `).join("") ||
    `<tr><td colspan="3">Belum ada catatan kehadiran.</td></tr>`;
}

// =====================================
// LAPORAN
// =====================================

function renderReport() {

  $("reportEmployees").textContent =
    employees.length;

  $("reportAttendance").textContent =
    attendance.length;

  $("reportRoles").textContent =
    roles.length;

  const counts = {};

  employees.forEach(e => {
    counts[e.jabatan] =
      (counts[e.jabatan] || 0) + 1;
  });

  $("reportRows").innerHTML =
    Object.entries(counts).map(([role, total]) => `
      <tr>
        <td>${esc(role)}</td>
        <td>${total}</td>
      </tr>
    `).join("");
}

// =====================================
// RENDER SEMUA DATA
// =====================================

function renderAll() {

  renderDashboard();
  renderEmployees();
  renderRoles();
  renderAttendance();
  renderReport();

  $("attendanceEmployee").innerHTML =
    employees.map(e => `
      <option value="${esc(e.nip)}">
        ${esc(e.nama)} (${esc(e.nip)})
      </option>
    `).join("");

  if (!$("attendanceDate").value) {
    $("attendanceDate").value =
      new Date().toISOString().slice(0,10);
  }
}

// =====================================
// SAAT APLIKASI DIBUKA
// =====================================

document.addEventListener("DOMContentLoaded", () => {

  // Pilihan jabatan
  $("jabatanSelect").innerHTML =
    roles.map(([name]) =>
      `<option>${esc(name)}</option>`
    ).join("");

  // Navigasi
  document.querySelectorAll(".nav-link")
    .forEach(link => {

      link.addEventListener("click", event => {
        event.preventDefault();
        showPage(link.dataset.page);
      });

    });

  // Tombol kelola pegawai
  document.querySelectorAll("[data-go]")
    .forEach(button => {

      button.addEventListener("click", () => {
        showPage(button.dataset.go);
      });

    });

  // Tombol tutup modal
  document.querySelectorAll("[data-close]")
    .forEach(button => {

      button.addEventListener("click", () => {
        closeModal(button.dataset.close);
      });

    });

  // Tutup modal jika klik bagian luar
  document.querySelectorAll(".modal")
    .forEach(modal => {

      modal.addEventListener("click", event => {

        if (event.target === modal) {
          closeModal(modal.id);
        }

      });

    });

  // Tambah pegawai
  $("addEmployee").addEventListener(
    "click",
    openEmployeeForm
  );

  // Pencarian
  $("searchEmployee").addEventListener(
    "input",
    renderEmployees
  );

  // Simpan data pegawai
  $("employeeForm").addEventListener(
    "submit",
    event => {

      event.preventDefault();

      const index = $("editIndex").value;

      const item = {
        nip: $("nip").value.trim(),
        nama: $("nama").value.trim(),
        email: $("email").value.trim(),
        jabatan: $("jabatanSelect").value,
        unit: $("unit").value.trim()
      };

      if (index === "") {

        if (employees.some(e => e.nip === item.nip)) {
          alert("NIP sudah digunakan.");
          return;
        }

        employees.push(item);

      } else {

        employees[Number(index)] = item;

      }

      saveData();

      closeModal("employeeModal");

      renderAll();

    }
  );

  // Simpan kehadiran
  $("attendanceForm").addEventListener(
    "submit",
    event => {

      event.preventDefault();

      const nip = $("attendanceEmployee").value;

      const person = employees.find(
        e => e.nip === nip
      );

      if (!person) return;

      const tanggal = $("attendanceDate").value;
      const status = $("attendanceStatus").value;

      const index = attendance.findIndex(a =>
        a.nip === nip &&
        a.tanggal === tanggal
      );

      const record = {
        nip,
        nama: person.nama,
        tanggal,
        status
      };

      if (index >= 0) {
        attendance[index] = record;
      } else {
        attendance.push(record);
      }

      saveData();

      renderAll();

      alert("Kehadiran berhasil disimpan.");

    }
  );

  // Tampilkan data pertama kali
  saveData();

  renderAll();

});
