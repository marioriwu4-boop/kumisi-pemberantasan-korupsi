
/* ==================================================
   SIPEG - KOMISI PEMBERANTASAN KORUPSI
   DATA DEMONSTRASI: 60 PEGAWAI FIKTIF
   ================================================== */

// DAFTAR 60 NAMA PEGAWAI
const daftarNama = [
  "Andi Saputra",
  "Siti Rahma",
  "Budi Santoso",
  "Dewi Anggraini",
  "Rizky Pratama",
  "Nur Aisyah",
  "Fajar Hidayat",
  "Rina Oktaviani",
  "Dimas Firmansyah",
  "Putri Maharani",
  "Agus Setiawan",
  "Maya Sari",
  "Rudi Hartono",
  "Fitri Handayani",
  "Arif Nugroho",
  "Lina Marlina",
  "Eko Prasetyo",
  "Nadia Putri",
  "Hendra Wijaya",
  "Sri Wahyuni",
  "Doni Kurniawan",
  "Ayu Lestari",
  "Bayu Ramadhan",
  "Indah Permata",
  "Yoga Firmansyah",
  "Rani Amelia",
  "Ilham Maulana",
  "Desi Puspita",
  "Taufik Hidayat",
  "Vina Aprilia",
  "Rangga Saputra",
  "Wulan Sari",
  "Aditya Prakoso",
  "Nisa Khairunnisa",
  "Dedi Irawan",
  "Citra Lestari",
  "Farhan Akbar",
  "Melati Putri",
  "Gilang Ramadhan",
  "Intan Permatasari",
  "Reza Fahlevi",
  "Dian Anggraini",
  "Yusuf Maulana",
  "Tika Amelia",
  "Rian Kurnia",
  "Salsa Nabila",
  "Aldi Firmansyah",
  "Bella Safitri",
  "Robby Setiawan",
  "Nina Oktavia",
  "Wahyu Pratama",
  "Elsa Maharani",
  "Riko Saputra",
  "Dinda Pertiwi",
  "Kevin Alexander",
  "Anisa Rahmawati",
  "Darma Putra",
  "Lukman Hakim",
  "Febriansyah",
  "Kartika Sari"
];

// DAFTAR JABATAN
const roles = [
  ["Analis", "Mendukung analisis dan pengolahan informasi."],
  ["Administrasi", "Mendukung kegiatan administrasi perkantoran."],
  ["Staf", "Melaksanakan tugas operasional sesuai unit kerja."],
  ["Pengelola Data", "Mengelola dan memutakhirkan data."],
  ["Koordinator", "Mengkoordinasikan kegiatan dalam unit kerja."]
];

// DAFTAR UNIT KERJA
const daftarUnit = [
  "Pencegahan",
  "Sekretariat",
  "Pelayanan",
  "Penindakan",
  "Pendidikan dan Peran Serta Masyarakat"
];

// MEMBUAT 60 DATA PEGAWAI
const seedEmployees = daftarNama.map((nama, index) => ({
  nip: `SIM-${1001 + index}`,
  nama: nama,
  email: `pegawai${index + 1}@contoh.id`,
  jabatan: roles[index % roles.length][0],
  unit: daftarUnit[index % daftarUnit.length]
}));

// PENYIMPANAN DATA
const STORAGE_PEGAWAI = "sipeg_employees_60_v1";
const STORAGE_KEHADIRAN = "sipeg_attendance";

function loadData(key, defaultData) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultData;
  } catch (error) {
    return defaultData;
  }
}

let employees = loadData(STORAGE_PEGAWAI, seedEmployees);
let attendance = loadData(STORAGE_KEHADIRAN, []);

const $ = id => document.getElementById(id);

function saveData() {
  localStorage.setItem(STORAGE_PEGAWAI, JSON.stringify(employees));
  localStorage.setItem(STORAGE_KEHADIRAN, JSON.stringify(attendance));
}

// PENGAMAN TAMPILAN TEKS
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

// NAVIGASI MENU
function showPage(name) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("active", page.id === "page-" + name);
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.page === name);
  });

  const titles = {
    dashboard: "Dashboard",
    pegawai: "Data Pegawai",
    jabatan: "Data Jabatan",
    kehadiran: "Kehadiran",
    laporan: "Laporan"
  };

  $("pageTitle").textContent = titles[name] || "Dashboard";
  renderAll();
}

// MODAL
function openModal(id) {
  $(id).classList.remove("hidden");
}

function closeModal(id) {
  $(id).classList.add("hidden");
}

// DETAIL BIODATA PEGAWAI
function openEmployeeDetail(index) {
  const e = employees[index];
  if (!e) return;

  const inisial = e.nama
    .split(/\s+/)
    .map(kata => kata[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  $("detailTitle").textContent = "Biodata Pegawai";

  $("detailContent").innerHTML = `
    <div class="profile-strip">
      <div class="profile-avatar">${esc(inisial)}</div>
      <div>
        <h3>${esc(e.nama)}</h3>
        <p>NIP: ${esc(e.nip)}</p>
        <small>Foto profil belum diunggah</small>
      </div>
    </div>

    <table class="bio-table">
      <tbody>
        <tr><th>ID PERSONIL</th><td>${esc(e.nip)}</td></tr>
        <tr><th>NIP</th><td>${esc(e.nip)}</td></tr>
        <tr><th>NAMA LENGKAP</th><td>${esc(e.nama)}</td></tr>
        <tr><th>EMAIL</th><td>${esc(e.email)}</td></tr>
        <tr><th>UNIT KERJA</th><td>${esc(e.unit)}</td></tr>
        <tr><th>JABATAN</th><td>${esc(e.jabatan)}</td></tr>
        <tr><th>STATUS</th><td>Aktif</td></tr>
      </tbody>
    </table>
  `;

  openModal("detailModal");
}

// DETAIL JABATAN
function openRoleDetail(name) {
  const role = roles.find(r => r[0] === name);
  const members = employees.filter(e => e.jabatan === name);

  $("detailTitle").textContent = "Detail Jabatan";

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
              const index = employees.indexOf(e);
              return `
                <tr>
                  <td>${esc(e.nip)}</td>
                  <td>${esc(e.nama)}</td>
                  <td>${esc(e.unit)}</td>
                  <td>
                    <button class="action-btn"
                      onclick="openEmployeeDetail(${index})">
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

// DASHBOARD
function renderDashboard() {
  $("totalPegawai").textContent = employees.length;

  $("totalJabatan").textContent =
    new Set(employees.map(e => e.jabatan)).size;

  const today = new Date().toLocaleDateString("en-CA");

  $("totalHadir").textContent = attendance.filter(a =>
    a.tanggal === today && a.status === "Hadir"
  ).length;

  $("dashboardRows").innerHTML =
    employees.slice(-5).reverse().map(e => {
      const index = employees.indexOf(e);

      return `
        <tr>
          <td>${esc(e.nip)}</td>
          <td>${esc(e.nama)}</td>
          <td>${esc(e.jabatan)}</td>
          <td>${esc(e.unit)}</td>
          <td>
            <button class="action-btn"
              onclick="openEmployeeDetail(${index})">
              View
            </button>
          </td>
        </tr>
      `;
    }).join("");
}

// TABEL DATA PEGAWAI
function renderEmployees() {
  const query = ($("searchEmployee").value || "").toLowerCase();

  const filtered = employees
    .map((e, index) => ({ ...e, index }))
    .filter(e =>
      [e.nip, e.nama, e.email, e.unit, e.jabatan]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );

  $("employeeRows").innerHTML = filtered.map(e => `
    <tr>
      <td>${esc(e.nip)}</td>
      <td><b>${esc(e.nama)}</b></td>
      <td>${esc(e.email)}</td>
      <td>${esc(e.jabatan)}</td>
      <td>${esc(e.unit)}</td>
      <td>
        <button class="action-btn"
          onclick="openEmployeeDetail(${e.index})">View</button>
        <button class="action-btn"
          onclick="editEmployee(${e.index})">Edit</button>
        <button class="action-btn delete"
          onclick="deleteEmployee(${e.index})">Hapus</button>
      </td>
    </tr>
  `).join("") ||
  `<tr><td colspan="6">Data tidak ditemukan.</td></tr>`;
}

// DATA JABATAN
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

// TAMBAH PEGAWAI
function openEmployeeForm() {
  $("employeeForm").reset();
  $("editIndex").value = "";
  $("employeeFormTitle").textContent = "Tambah Pegawai";
  openModal("employeeModal");
}

// EDIT PEGAWAI
function editEmployee(index) {
  const e = employees[index];
  if (!e) return;

  $("editIndex").value = index;
  $("employeeFormTitle").textContent = "Edit Pegawai";
  $("nip").value = e.nip;
  $("nama").value = e.nama;
  $("email").value = e.email;
  $("jabatanSelect").value = e.jabatan;
  $("unit").value = e.unit;

  openModal("employeeModal");
}

// HAPUS PEGAWAI
function deleteEmployee(index) {
  if (!confirm("Apakah Anda yakin ingin menghapus pegawai ini?")) return;

  employees.splice(index, 1);
  saveData();
  renderAll();
}

// KEHADIRAN
function renderAttendance() {
  $("attendanceRows").innerHTML =
    attendance.slice().sort((a, b) =>
      b.tanggal.localeCompare(a.tanggal)
    ).map(a => `
      <tr>
        <td>${esc(a.tanggal)}</td>
        <td>${esc(a.nama)}</td>
        <td>
          <span class="status status-${esc(a.status.toLowerCase())}">
            ${esc(a.status)}
          </span>
        </td>
      </tr>
    `).join("") ||
    `<tr><td colspan="3">Belum ada catatan kehadiran.</td></tr>`;
}

// LAPORAN
function renderReport() {
  $("reportEmployees").textContent = employees.length;
  $("reportAttendance").textContent = attendance.length;
  $("reportRoles").textContent = roles.length;

  const counts = {};

  employees.forEach(e => {
    counts[e.jabatan] = (counts[e.jabatan] || 0) + 1;
  });

  $("reportRows").innerHTML =
    Object.entries(counts).map(([role, total]) => `
      <tr>
        <td>${esc(role)}</td>
        <td>${total}</td>
      </tr>
    `).join("");
}

// TAMPILKAN SEMUA DATA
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
      new Date().toLocaleDateString("en-CA");
  }
}

// SAAT WEBSITE DIBUKA
document.addEventListener("DOMContentLoaded", () => {

  // Pilihan jabatan
  $("jabatanSelect").innerHTML = roles.map(([name]) =>
    `<option value="${esc(name)}">${esc(name)}</option>`
  ).join("");

  // Navigasi
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      showPage(link.dataset.page);
    });
  });

  // Tombol menuju halaman
  document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => {
      showPage(button.dataset.go);
    });
  });

  // Tombol tutup modal
  document.querySelectorAll("[data-close]").forEach(button => {
    button.addEventListener("click", () => {
      closeModal(button.dataset.close);
    });
  });

  // Tutup modal jika klik bagian luar
  document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", event => {
      if (event.target === modal) closeModal(modal.id);
    });
  });

  // Tombol tambah pegawai
  $("addEmployee").addEventListener("click", openEmployeeForm);

  // Pencarian pegawai
  $("searchEmployee").addEventListener("input", renderEmployees);

  // Simpan tambah dan edit pegawai
  $("employeeForm").addEventListener("submit", event => {
    event.preventDefault();

    const index = $("editIndex").value;

    const item = {
      nip: $("nip").value.trim(),
      nama: $("nama").value.trim(),
      email: $("email").value.trim(),
      jabatan: $("jabatanSelect").value,
      unit: $("unit").value.trim()
    };

    if (!item.nip || !item.nama || !item.unit) {
      alert("Mohon lengkapi data pegawai.");
      return;
    }

    const duplicate = employees.some((e, i) =>
      e.nip === item.nip && String(i) !== index
    );

    if (duplicate) {
      alert("NIP sudah digunakan.");
      return;
    }

    if (index === "") {
      employees.push(item);
    } else {
      employees[Number(index)] = item;
    }

    saveData();
    closeModal("employeeModal");
    renderAll();
    alert("Data pegawai berhasil disimpan.");
  });

  // Simpan kehadiran
  $("attendanceForm").addEventListener("submit", event => {
    event.preventDefault();

    const nip = $("attendanceEmployee").value;
    const person = employees.find(e => e.nip === nip);

    if (!person) {
      alert("Pilih pegawai terlebih dahulu.");
      return;
    }

    const tanggal = $("attendanceDate").value;
    const status = $("attendanceStatus").value;

    const index = attendance.findIndex(a =>
      a.nip === nip && a.tanggal === tanggal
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
  });

  // Simpan data awal dan tampilkan aplikasi
  saveData();
  renderAll();
});
