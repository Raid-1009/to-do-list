const namaHari = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];

const hariIni = new Date();
const tanggal = hariIni.getDate().toString().padStart(2, "0");
const bulan = (hariIni.getMonth() + 1).toString().padStart(2, "0");
const tahun = hariIni.getFullYear();

const hari = namaHari[hariIni.getDay()];

document.getElementById("tanggal2").textContent =
  `${hari}, ${tanggal}-${bulan}-${tahun}`;

const myList = [];
const myInput = document.getElementById("myInput");
const buttonAdd = document.getElementById("btn");
const areaList = document.getElementById("area-list");

// const deleteBtn = document.createElement("span");
// const x = document.createTextNode("x");

// deletBtn.appendChild(x);

function tambahTugas() {
  let tugasBaru = myInput.value;
  if (tugasBaru === "") {
    alert("isi tugas terlebih dahulu");
    return;
  }
  const tugas = {
    nama: tugasBaru,
    selesai: false,
  };

  myList.push(tugas);

  tampilTugas();

  myInput.value = "";
}

function tampilTugas() {
  areaList.innerHTML = "";

  myList.forEach((item, index) => {
    const li = document.createElement("li");

    li.textContent = item.nama;

    areaList.appendChild(li);
  });
}

buttonAdd.addEventListener("click", tambahTugas);
