const seedEmployees = [
 {nip:"SIM-1001", nama:"Andi Saputra", email:"andi.saputra@contoh.id", jabatan:"Analis", unit:"Pencegahan"},
 {nip:"SIM-1002", nama:"Siti Rahma", email:"siti.rahma@contoh.id", jabatan:"Administrasi", unit:"Sekretariat"},
 {nip:"SIM-1003", nama:"Budi Santoso", email:"budi.santoso@contoh.id", jabatan:"Staf", unit:"Pelayanan"},
 {nip:"SIM-1004", nama:"Dewi Anggraini", email:"dewi.anggraini@contoh.id", jabatan:"Pengelola Data", unit:"Penindakan"},
 {nip:"SIM-1005", nama:"Rizky Pratama", email:"rizky.pratama@contoh.id", jabatan:"Koordinator", unit:"Pendidikan dan Peran Serta Masyarakat"},
 {nip:"SIM-1006", nama:"Nur Aisyah", email:"nur.aisyah@contoh.id", jabatan:"Analis", unit:"Pencegahan"},
 {nip:"SIM-1007", nama:"Fajar Hidayat", email:"fajar.hidayat@contoh.id", jabatan:"Administrasi", unit:"Sekretariat"},
 {nip:"SIM-1008", nama:"Rina Oktaviani", email:"rina.oktaviani@contoh.id", jabatan:"Staf", unit:"Pelayanan"},
 {nip:"SIM-1009", nama:"Dimas Firmansyah", email:"dimas.firmansyah@contoh.id", jabatan:"Pengelola Data", unit:"Penindakan"},
 {nip:"SIM-1010", nama:"Putri Maharani", email:"putri.maharani@contoh.id", jabatan:"Koordinator", unit:"Pendidikan dan Peran Serta Masyarakat"},
 {nip:"SIM-1011", nama:"Agus Setiawan", email:"agus.setiawan@contoh.id", jabatan:"Analis", unit:"Pencegahan"},
 {nip:"SIM-1012", nama:"Maya Lestari", email:"maya.lestari@contoh.id", jabatan:"Administrasi", unit:"Sekretariat"},
 {nip:"SIM-1013", nama:"Rudi Hartono", email:"rudi.hartono@contoh.id", jabatan:"Staf", unit:"Pelayanan"},
 {nip:"SIM-1014", nama:"Nadia Permata", email:"nadia.permata@contoh.id", jabatan:"Pengelola Data", unit:"Penindakan"},
 {nip:"SIM-1015", nama:"Arif Wibowo", email:"arif.wibowo@contoh.id", jabatan:"Koordinator", unit:"Pendidikan dan Peran Serta Masyarakat"},
 {nip:"SIM-1016", nama:"Intan Puspita", email:"intan.puspita@contoh.id", jabatan:"Analis", unit:"Pencegahan"},
 {nip:"SIM-1017", nama:"Eko Prasetyo", email:"eko.prasetyo@contoh.id", jabatan:"Administrasi", unit:"Sekretariat"},
 {nip:"SIM-1018", nama:"Lina Marlina", email:"lina.marlina@contoh.id", jabatan:"Staf", unit:"Pelayanan"},
 {nip:"SIM-1019", nama:"Bayu Kurniawan", email:"bayu.kurniawan@contoh.id", jabatan:"Pengelola Data", unit:"Penindakan"},
 {nip:"SIM-1020", nama:"Fitri Handayani", email:"fitri.handayani@contoh.id", jabatan:"Koordinator", unit:"Pendidikan dan Peran Serta Masyarakat"},
 {nip:"SIM-1021", nama:"Hendra Gunawan", email:"hendra.gunawan@contoh.id", jabatan:"Analis", unit:"Pencegahan"},
 {nip:"SIM-1022", nama:"Ayu Safitri", email:"ayu.safitri@contoh.id", jabatan:"Administrasi", unit:"Sekretariat"},
 {nip:"SIM-1023", nama:"Taufik Akbar", email:"taufik.akbar@contoh.id", jabatan:"Staf", unit:"Pelayanan"},
 {nip:"SIM-1024", nama:"Desi Kartika", email:"desi.kartika@contoh.id", jabatan:"Pengelola Data", unit:"Penindakan"},
 {nip:"SIM-1025", nama:"Yoga Prakoso", email:"yoga.prakoso@contoh.id", jabatan:"Koordinator", unit:"Pendidikan dan Peran Serta Masyarakat"},
 {nip:"SIM-1026", nama:"Rani Amelia", email:"rani.amelia@contoh.id", jabatan:"Analis", unit:"Pencegahan"},
 {nip:"SIM-1027", nama:"Ilham Maulana", email:"ilham.maulana@contoh.id", jabatan:"Administrasi", unit:"Sekretariat"},
 {nip:"SIM-1028", nama:"Citra Wulandari", email:"citra.wulandari@contoh.id", jabatan:"Staf", unit:"Pelayanan"},
 {nip:"SIM-1029", nama:"Dedi Irawan", email:"dedi.irawan@contoh.id", jabatan:"Pengelola Data", unit:"Penindakan"},
 {nip:"SIM-1030", nama:"Vina Aprilia", email:"vina.aprilia@contoh.id", jabatan:"Koordinator", unit:"Pendidikan dan Peran Serta Masyarakat"},
 {nip:"SIM-1031", nama:"Rangga Aditya", email:"rangga.aditya@contoh.id", jabatan:"Analis", unit:"Pencegahan"},
 {nip:"SIM-1032", nama:"Nisa Khairunnisa", email:"nisa.khairunnisa@contoh.id", jabatan:"Administrasi", unit:"Sekretariat"},
 {nip:"SIM-1033", nama:"Wahyu Ramadhan", email:"wahyu.ramadhan@contoh.id", jabatan:"Staf", unit:"Pelayanan"},
 {nip:"SIM-1034", nama:"Salsa Nabila", email:"salsa.nabila@contoh.id", jabatan:"Pengelola Data", unit:"Penindakan"},
 {nip:"SIM-1035", nama:"Gilang Ramdani", email:"gilang.ramdani@contoh.id", jabatan:"Koordinator", unit:"Pendidikan dan Peran Serta Masyarakat"},
 {nip:"SIM-1036", nama:"Anisa Putri", email:"anisa.putri@contoh.id", jabatan:"Analis", unit:"Pencegahan"},
 {nip:"SIM-1037", nama:"Reza Pahlevi", email:"reza.pahlevi@contoh.id", jabatan:"Administrasi", unit:"Sekretariat"},
 {nip:"SIM-1038", nama:"Melati Sari", email:"melati.sari@contoh.id", jabatan:"Staf", unit:"Pelayanan"},
 {nip:"SIM-1039", nama:"Fikri Alamsyah", email:"fikri.alamsyah@contoh.id", jabatan:"Pengelola Data", unit:"Penindakan"},
 {nip:"SIM-1040", nama:"Yuni Astuti", email:"yuni.astuti@contoh.id", jabatan:"Koordinator", unit:"Pendidikan dan Peran Serta Masyarakat"},
 {nip:"SIM-1041", nama:"Aldi Kurnia", email:"aldi.kurnia@contoh.id", jabatan:"Analis", unit:"Pencegahan"},
 {nip:"SIM-1042", nama:"Larasati Dewi", email:"larasati.dewi@contoh.id", jabatan:"Administrasi", unit:"Sekretariat"},
 {nip:"SIM-1043", nama:"Doni Firmansyah", email:"doni.firmansyah@contoh.id", jabatan:"Staf", unit:"Pelayanan"},
 {nip:"SIM-1044", nama:"Aulia Rahman", email:"aulia.rahman@contoh.id", jabatan:"Pengelola Data", unit:"Penindakan"},
 {nip:"SIM-1045", nama:"Riko Saputra", email:"riko.saputra@contoh.id", jabatan:"Koordinator", unit:"Pendidikan dan Peran Serta Masyarakat"},
 {nip:"SIM-1046", nama:"Tika Pertiwi", email:"tika.pertiwi@contoh.id", jabatan:"Analis", unit:"Pencegahan"},
 {nip:"SIM-1047", nama:"Miftahul Huda", email:"miftahul.huda@contoh.id", jabatan:"Administrasi", unit:"Sekretariat"},
 {nip:"SIM-1048", nama:"Febriansyah Putra", email:"febriansyah.putra@contoh.id", jabatan:"Staf", unit:"Pelayanan"},
 {nip:"SIM-1049", nama:"Niken Larasati", email:"niken.larasati@contoh.id", jabatan:"Pengelola Data", unit:"Penindakan"},
 {nip:"SIM-1050", nama:"Danu Prabowo", email:"danu.prabowo@contoh.id", jabatan:"Koordinator", unit:"Pendidikan dan Peran Serta Masyarakat"},
 {nip:"SIM-1051", nama:"Syarif Hidayat", email:"syarif.hidayat@contoh.id", jabatan:"Analis", unit:"Pencegahan"},
 {nip:"SIM-1052", nama:"Nanda Prameswari", email:"nanda.prameswari@contoh.id", jabatan:"Administrasi", unit:"Sekretariat"},
 {nip:"SIM-1053", nama:"Irwan Setiawan", email:"irwan.setiawan@contoh.id", jabatan:"Staf", unit:"Pelayanan"},
 {nip:"SIM-1054", nama:"Bella Oktavia", email:"bella.oktavia@contoh.id", jabatan:"Pengelola Data", unit:"Penindakan"},
 {nip:"SIM-1055", nama:"Rafi Nugraha", email:"rafi.nugraha@contoh.id", jabatan:"Koordinator", unit:"Pendidikan dan Peran Serta Masyarakat"},
 {nip:"SIM-1056", nama:"Elsa Maharani", email:"elsa.maharani@contoh.id", jabatan:"Analis", unit:"Pencegahan"},
 {nip:"SIM-1057", nama:"Joko Susilo", email:"joko.susilo@contoh.id", jabatan:"Administrasi", unit:"Sekretariat"},
 {nip:"SIM-1058", nama:"Kirana Ayuningtyas", email:"kirana.ayuningtyas@contoh.id", jabatan:"Staf", unit:"Pelayanan"},
 {nip:"SIM-1059", nama:"Yusuf Fadillah", email:"yusuf.fadillah@contoh.id", jabatan:"Pengelola Data", unit:"Penindakan"},
 {nip:"SIM-1060", nama:"Ratna Sari", email:"ratna.sari@contoh.id", jabatan:"Koordinator", unit:"Pendidikan dan Peran Serta Masyarakat"}
];
const roles = [
 ["Analis","Mendukung analisis dan pengolahan informasi."],
 ["Administrasi","Mendukung kegiatan administrasi perkantoran."],
 ["Staf","Melaksanakan tugas operasional sesuai unit kerja."],
 ["Pengelola Data","Mengelola dan memutakhirkan data."],
 ["Koordinator","Mengkoordinasikan kegiatan dalam unit kerja."]
];
const getData=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))||fallback}catch{return fallback}};
const employees=getData("sipeg_employees",seedEmployees);
const attendance=getData("sipeg_attendance",[]);
const saveAll=()=>{localStorage.setItem("sipeg_employees",JSON.stringify(employees));localStorage.setItem("sipeg_attendance",JSON.stringify(attendance));};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderDashboard(){
 const el=id=>document.getElementById(id);
 if(el("totalPegawai")){el("totalPegawai").textContent=employees.length;el("totalJabatan").textContent=new Set(employees.map(e=>e.jabatan)).size;const today=new Date().toISOString().slice(0,10);el("totalHadir").textContent=attendance.filter(a=>a.tanggal===today&&a.status==="Hadir").length;el("dashboardRows").innerHTML=employees.slice(-5).reverse().map(e=>`<tr><td>${esc(e.nip)}</td><td><b>${esc(e.nama)}</b></td><td>${esc(e.jabatan)}</td><td>${esc(e.unit)}</td></tr>`).join("")||'<tr><td colspan="4">Belum ada data pegawai.</td></tr>';}
}
function renderEmployees(){
 const body=document.getElementById("employeeRows");if(!body)return;
 const q=(document.getElementById("searchEmployee")?.value||"").toLowerCase();
 const filtered=employees.map((e,i)=>({...e,_i:i})).filter(e=>[e.nip,e.nama,e.email,e.unit,e.jabatan].join(" ").toLowerCase().includes(q));
 body.innerHTML=filtered.map(e=>`<tr><td>${esc(e.nip)}</td><td><b>${esc(e.nama)}</b></td><td>${esc(e.email||"-")}</td><td>${esc(e.jabatan)}</td><td>${esc(e.unit)}</td><td><button class="action-btn" onclick="editEmployee(${e._i})">Edit</button><button class="action-btn delete" onclick="deleteEmployee(${e._i})">Hapus</button></td></tr>`).join("")||'<tr><td colspan="6">Data tidak ditemukan.</td></tr>';
}
function openEmployeeForm(){document.getElementById("employeeForm").reset();document.getElementById("editIndex").value="";document.getElementById("employeeFormTitle").textContent="Tambah Pegawai";document.getElementById("employeeModal").classList.remove("hidden");}
function closeEmployeeForm(){document.getElementById("employeeModal").classList.add("hidden");}
function editEmployee(i){const e=employees[i];openEmployeeForm();document.getElementById("employeeFormTitle").textContent="Edit Pegawai";document.getElementById("editIndex").value=i;["nip","nama","email","jabatanSelect","unit"].forEach((id,j)=>document.getElementById(id).value=[e.nip,e.nama,e.email,e.jabatan,e.unit][j]||"");}
function saveEmployee(ev){ev.preventDefault();const i=document.getElementById("editIndex").value;const item={nip:document.getElementById("nip").value.trim(),nama:document.getElementById("nama").value.trim(),email:document.getElementById("email").value.trim(),jabatan:document.getElementById("jabatanSelect").value,unit:document.getElementById("unit").value.trim()};if(i===""){if(employees.some(e=>e.nip===item.nip)){alert("NIP simulasi sudah digunakan.");return}employees.push(item)}else employees[Number(i)]=item;saveAll();closeEmployeeForm();renderEmployees();renderDashboard();}
function deleteEmployee(i){if(confirm("Hapus data pegawai ini?")){employees.splice(i,1);saveAll();renderEmployees();renderDashboard();}}
function renderRoles(){const el=document.getElementById("roleGrid");if(el)el.innerHTML=roles.map(([name,desc])=>`<article class="role-card"><b>${esc(name)}</b><p>${esc(desc)}</p></article>`).join("")}
function initAttendance(){const select=document.getElementById("attendanceEmployee");if(!select)return;select.innerHTML=employees.map(e=>`<option value="${esc(e.nip)}">${esc(e.nama)} (${esc(e.nip)})</option>`).join("");const date=document.getElementById("attendanceDate");if(date)date.value=new Date().toISOString().slice(0,10);renderAttendance();}
function saveAttendance(ev){ev.preventDefault();const nip=document.getElementById("attendanceEmployee").value;const person=employees.find(e=>e.nip===nip);if(!person){alert("Tambahkan data pegawai terlebih dahulu.");return}const tanggal=document.getElementById("attendanceDate").value;const status=document.getElementById("attendanceStatus").value;const old=attendance.findIndex(a=>a.nip===nip&&a.tanggal===tanggal);const record={nip,nama:person.nama,tanggal,status};if(old>=0)attendance[old]=record;else attendance.push(record);saveAll();renderAttendance();renderDashboard();alert("Kehadiran berhasil disimpan.");}
function renderAttendance(){const body=document.getElementById("attendanceRows");if(!body)return;body.innerHTML=attendance.slice().sort((a,b)=>b.tanggal.localeCompare(a.tanggal)).map(a=>`<tr><td>${esc(a.tanggal)}</td><td>${esc(a.nama)}</td><td><span class="status status-${a.status.toLowerCase()}">${esc(a.status)}</span></td></tr>`).join("")||'<tr><td colspan="3">Belum ada catatan kehadiran.</td></tr>'}
function renderReport(){const a=document.getElementById("reportEmployees");if(!a)return;document.getElementById("reportEmployees").textContent=employees.length;document.getElementById("reportAttendance").textContent=attendance.length;document.getElementById("reportRoles").textContent=roles.length;const counts={};employees.forEach(e=>counts[e.jabatan]=(counts[e.jabatan]||0)+1);document.getElementById("reportRows").innerHTML=Object.entries(counts).map(([r,n])=>`<tr><td>${esc(r)}</td><td>${n}</td></tr>`).join("")||'<tr><td colspan="2">Belum ada data.</td></tr>'}
document.addEventListener("DOMContentLoaded",()=>{saveAll();renderDashboard();renderEmployees();renderRoles();initAttendance();renderReport();});
