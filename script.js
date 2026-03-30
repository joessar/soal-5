//soal A1
const btnPesan = document.querySelector('.banner-btn'); 
//kesalahannya ada disini sebelumnya tertulis .banner-buttons, salah karena tidak sesuai dengan nama kelas di html
btnPesan.addEventListener('click', function(e) {
  e.preventDefault();
  alert ('Promo aktif! Ongkir gratis untuk pesanan pertama Anda.');
});

//soal A2
const judulBanner = document.querySelector('.banner-text h2');
//kesalahan ada disini sebelumnya tertulis .promo-heading, salah karena tidak sesuai dengan nama kelas di html, dan ditambahkan tag element nya yaitu h2
//selain itu sebelumnya menggunakan selector khusus id, padahal di html menggunakan kelas saja tidak ada id
judulBanner.innerText = '🎉 Promo Spesial Hari Ini!';


//soal 3
const cards = document.querySelectorAll('.restaurant-card');
//kesalahan ada disini sebelumnya tertulis cards menggunakan s, seharsunya card saja

let total = 0;
for (let i = 0; i < cards.length; i++) {
    //kesalahan karena <=, maka akan dihitung dari 0 sampai 6 totalnya jadi 7
  total++;
}

console.log('Jumlah restoran: ' + total);


//soal B1
const active = document.querySelectorAll('.category-item');
active.forEach(function(item) {
  item.addEventListener('click', function() {
    active.forEach(function(el) {
      el.classList.remove('active');
    });
    this.classList.add('active');
  });
});

//soal B2
const search = document.querySelector('.search-input');
search.addEventListener('input', function() {
  const query = this.value.toLowerCase();
  const cards = document.querySelectorAll('.restaurant-card');
  cards.forEach(function(card) {
    const name = card.querySelector('h3').innerText.toLowerCase();
    if (name.includes(query)) {
        card.style.display = '';
    } else {
        card.style.display = 'none';
    }
  });
});

//soal B3
const reviewerNama = document.getElementById('nama-reviewer');
const ulasanIsi = document.getElementById('isi-ulasan');
const ulasanKirim = document.getElementById('btn-kirim-ulasan');
const ulasanPesan = document.getElementById('pesan-ulasan');

ulasanKirim.addEventListener('click', function(){
    const nama = reviewerNama.value.trim();
    const ulasan = ulasanIsi.value.trim();

    if (nama == ""){
        ulasanPesan.textContent = "Nama tidak boleh kosong!";
        ulasanPesan.style.color = "#ef4444";
    }

    else if (ulasan == ""){
        ulasanPesan.textContent = "Ulasan tidak boleh kosong!";
        ulasanPesan.style.color = "#ef4444";
    }

    else if (ulasan.length < 10){
        ulasanPesan.textContent = "Ulasan terlalu singkat. Minimal 10 karakter";
        ulasanPesan.style.color = "#f97316";
    }

    else {
        ulasanPesan.textContent = "Terima kasih, ${nama}! Ulasanmu telah dikirim.";
        ulasanPesan.style.color = "#22c55e";
        reviewerNama.value = "";
        ulasanIsi.value = "";
    }
})