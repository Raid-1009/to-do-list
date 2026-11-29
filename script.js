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

const myList = JSON.parse(localStorage.getItem('todo')) || [];
const myInput = document.getElementById("myInput");
const buttonAdd = document.getElementById("btn");
const areaList = document.getElementById("area-list");


function simpanTugas(){
  localStorage.setItem('todo', JSON.stringify(myList))
}

function tambahTugas() {
  let tugasBaru = myInput.value;
  if (tugasBaru.trim() === "") {
    alert("isi tugas terlebih dahulu");
    return;
  }
  const tugas = {
    nama: tugasBaru,
    selesai: false,
  };

  myList.push(tugas);

  tampilTugas();
  simpanTugas()

  myInput.value = "";
}

function tampilTugas() {
  areaList.innerHTML = "";

  myList.forEach((item, index) => {
    const li = document.createElement("li");

    li.textContent = item.nama;

    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "HAPUS";

    const btnSelesai = document.createElement("button")
    btnSelesai.textContent = "Selesai"

    li.appendChild(btnSelesai)

    li.appendChild(deleteBtn);

    areaList.appendChild(li);

    deleteBtn.addEventListener("click", function () {
      myList.splice(index, 1);

      tampilTugas();
    });

    btnSelesai.addEventListener('click',function(){
      item.selesai = !item.selesai;


        if(item.selesai){
          li.classList.add('selesai')
        }


      simpanTugas()
      tampilTugas()
    })

  });
}

buttonAdd.addEventListener("click", tambahTugas);

tampilTugas()
