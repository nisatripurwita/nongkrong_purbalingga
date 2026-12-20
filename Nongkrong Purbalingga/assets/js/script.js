const daftarTempat = [
    {
        id: 1,
        nama: "Titik Mula Coffee & Eats",
        kategori: "coffee-shop",
        label: "Coffee Shop",
        deskripsi: "Tempat menikmati kopi dan makanan dengan suasana yang cocok untuk berkumpul bersama teman.",
        alamat: "Jl. Dipokusumo No. 28, Purbalingga Lor",
        harga: "Rp25-50rb",
        foto: "img/titik mula.PNG",
        maps: "Titik Mula Coffee Eats Purbalingga"
    },
    {
        id: 2,
        nama: "GUMA Landscape",
        kategori: "outdoor",
        label: "Outdoor",
        deskripsi: "Tempat menikmati suasana alam dan pemandangan yang cocok untuk bersantai.",
        alamat: "Gerdu, Serang, Karangreja, Purbalingga",
        harga: "Rp50-150rb",
        foto: "img/guma cafe.png",
        maps: "GUMA Landscape Purbalingga"
    },
    {
        id: 3,
        nama: "Kothak Cafe & Photo",
        kategori: "cafe",
        label: "Cafe",
        deskripsi: "Cafe untuk menikmati waktu santai dan berkumpul bersama teman.",
        alamat: "Jl. AW Sumarmo No. 39, Kembaran Kulon",
        harga: "Rp25-50rb",
        foto: "img/kothak.PNG",
        maps: "Kothak Cafe and Photo Purbalingga"
    },
    {
        id: 4,
        nama: "Gardenia Cafe & Resto",
        kategori: "nongkrong",
        label: "Tempat Nongkrong",
        deskripsi: "Tempat untuk menikmati makanan dan menghabiskan waktu bersama teman atau keluarga.",
        alamat: "Jl. Letnan Yusuf, Babakan, Kalimanah",
        harga: "Rp25-50rb",
        foto: "img/gardenia.PNG",
        maps: "Gardenia Cafe Resto Purbalingga"
    },
    {
        id: 5,
        nama: "Cinta Kita Coffee & Resto",
        kategori: "coffee-shop",
        label: "Coffee Shop",
        deskripsi: "Tempat menikmati kopi dan makanan dengan suasana santai.",
        alamat: "Jl. Lingkar Barat No. 17, Purbalingga Kidul",
        harga: "Rp25-50rb",
        foto: "img/cinta kita.PNG",
        maps: "Cinta Kita Coffee Resto Purbalingga"
    },
    {
        id: 6,
        nama: "Persia Cafe",
        kategori: "cafe",
        label: "Cafe",
        deskripsi: "Pilihan tempat untuk bersantai dan menikmati waktu luang di Purbalingga.",
        alamat: "Jl. Jambu Karang No. 3, Purbalingga Lor",
        harga: "Rp25-50rb",
        foto: "img/persia.PNG",
        maps: "Persia Cafe Purbalingga"
    },
    {
        id: 7,
        nama: "Kopi JS",
        kategori: "coffee shop/cafe",
        label: "coffee-shop",
        deskripsi: "Tempat ngopi dan santai",
        alamat: "Jl. MT. Haryono No. 29, Purbalingga Kulon, Kec. Purbalingga, Kabupaten Purbalingga",
        harga: "Rp15-25rb",
        foto: "img/kopijs.PNG",
        maps: "KOPI JS Purbalingga"
    },
    {
        id: 8,
        nama: "RUMA KOPI",
        kategori: "coffee-shop",
        label: "Coffee Shop",
        deskripsi: "Tempat untuk menikmati kopi dan menghabiskan waktu santai.",
        alamat: "Jl. Raya Purbalingga No. 123, Purbalingga Lor",
        harga: "Rp12-25rb",
        foto: "img/ruma.PNG",
        maps: "RUMA KOPI Purbalingga"
    },
    {
        id: 9,
        nama: "Kopi Kenangan",
        kategori: "coffee-shop",
        label: "coffe-shop",
        deskripsi: "tempat ngopi santai",
        alamat: "Jl. Jend. Sudirman No. 168, Purbalingga Wetan, Kec. Purbalingga, Kabupaten Purbalingga, Jawa Tengah 53317",
        harga: "Rp19rb",
        foto: "img/kopken.PNG",
        maps: "Kopi Kenangan - Ruko Jendral Sudirman Purbalingga"
    },
    {
        id: 10,
        nama: "Kopi Dipo",
        kategori: "coffee-shop",
        label: "Coffee Shop",
        deskripsi: "Tempat untuk menikmati kopi dan menghabiskan waktu santai.",
        alamat: "Jl. Dipokusumo No. 11, Purbalingga Lor",
        harga: "Rp13-50rb",
        foto: "img/kopi dipo.PNG",
        maps: "Kopi Dipo Purbalingga"
    }
];


const placeGrid = document.getElementById("placeGrid");
const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const filterButtons = document.querySelectorAll(".filter-button");
const resultCount = document.getElementById("resultCount");
const emptyMessage = document.getElementById("emptyMessage");

let kategoriAktif = "semua";


function buatKartu(tempat) {

    function escapeHTML(teks) {
        return String(teks ?? "").replace(/[&<>"']/g, function (karakter) {
            const karakterAman = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return karakterAman[karakter];
        });
    }

    const nama = escapeHTML(tempat.nama);
    const label = escapeHTML(tempat.label);
    const deskripsi = escapeHTML(tempat.deskripsi);
    const alamat = escapeHTML(tempat.alamat);
    const harga = escapeHTML(tempat.harga);

    const hargaHTML = tempat.harga === "Belum dikonfirmasi"
        ? `<strong>Harga belum dikonfirmasi</strong>`
        : `<strong>${harga}</strong>`;

const fotoURL = String(tempat.foto ?? "");

const fotoAman = /^img\/[a-zA-Z0-9 _()-]+\.(jpg|jpeg|png|webp)$/i.test(fotoURL)
    ? fotoURL
    : "img/pbg.PNG";

    const mapsURL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(String(tempat.maps ?? ""))}`;

    return `
        <article class="place-card">

            <div class="card-image">
                <img
                    src="${fotoAman}"
                    alt="Foto ${nama}"
                    loading="lazy"
                >
            </div>

            <div class="card-content">

                <span class="card-category">
                    ${label}
                </span>

                <h3>${nama}</h3>

                <p class="card-description">
                    ${deskripsi}
                </p>

                <div class="card-price">
                    <small>Harga mulai dari</small>
                    ${hargaHTML}
                </div>

                <div class="card-address">
                    <span>📍</span>
                    <p>${alamat}</p>
                </div>

                <a
                    href="${mapsURL}"
                    class="maps-button"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Lihat Lokasi di Google Maps →
                </a>

            </div>

        </article>
    `;
}


function tampilkanTempat() {

    const kataKunci = searchInput.value
        .toLowerCase()
        .trim();

    const hasilFilter = daftarTempat.filter(function (tempat) {

        const cocokKategori =
            kategoriAktif === "semua" ||
            tempat.kategori === kategoriAktif;

        const informasiTempat = `
            ${tempat.nama}
            ${tempat.label}
            ${tempat.deskripsi}
            ${tempat.alamat}
        `.toLowerCase();

        const cocokPencarian = informasiTempat.includes(kataKunci);

        return cocokKategori && cocokPencarian;

    });


    placeGrid.innerHTML = hasilFilter
        .map(buatKartu)
        .join("");

HTMLButtonElement
    resultCount.textContent =
        `Menampilkan ${hasilFilter.length} dari ${daftarTempat.length} tempat`;


    if (hasilFilter.length === 0) {
        emptyMessage.style.display = "block";
        placeGrid.style.display = "none";
    } else {
        emptyMessage.style.display = "none";
        placeGrid.style.display = "grid";
    }

    document.querySelectorAll(".card-image img").forEach(function (gambar) {
        gambar.addEventListener("error", function () {
            const fallback = document.createElement("div");
            fallback.className = "image-fallback";
            fallback.textContent = "☕";
            gambar.parentElement.replaceChildren(fallback);
        });
    });

}


searchInput.addEventListener("input", function () {

    clearSearch.style.display = searchInput.value ? "block" : "none";

    tampilkanTempat();

});


clearSearch.addEventListener("click", function () {

    searchInput.value = "";
    clearSearch.style.display = "none";

    tampilkanTempat();

    searchInput.focus();

});


filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        filterButtons.forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        kategoriAktif = button.dataset.filter;

        tampilkanTempat();

    });

});


const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("open");

    menuToggle.textContent =
        navMenu.classList.contains("open") ? "×" : "☰";

});


document.querySelectorAll(".filter-button").forEach(function (button) {
    button.addEventListener("click", function () {
        document.querySelectorAll(".filter-button").forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        kategoriAktif = button.dataset.filter;
        tampilkanTempat();
    });
});


document.getElementById("year").textContent =
    new Date().getFullYear();


tampilkanTempat();

document.querySelectorAll(".nav-link").forEach(function(link) {
    link.addEventListener("click", function() {

        document.querySelectorAll(".nav-link").forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});