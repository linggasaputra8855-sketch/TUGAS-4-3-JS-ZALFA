alert("Ini cerpen");
document.write
    const form = document.getElementById("FormSaya");
    const hasil = document.getElementById("gatau");

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Ambil nilai dari input
      const jahat = document.getElementById("bantal").value;
      const baik = document.getElementById("guling").value;
      const paw = document.getElementById("selimut").value;

      // Tampilkan hasil
      hasil.style.display = "block";
      hasil.innerHTML = `
        <h2>CERPEN</h2>
        <p>Pada suatu hari, hiduplah seekor ${jahat} yang tinggal di dalam ${paw}. si ${jahat} terkenal sebagai hewan yang bisa berlari dengan cepat dibandingkan dengan hewan-hewan lainnya di ${paw}.

Suatu ketika, ${jahat} yang merasa kemampuannya semakin hebat dalam balap lari, mengajak ${baik} untuk bertanding. ${baik} yang rendah hati pun menyambut dengan antusias ajakan dari ${jahat}. Akhirnya keduanya mempersiapkan balap lari tersebut dan ditemani oleh hewan-hewan lainnya yang ada di ${paw}.

${jahat} yang merasa lebih hebat berhasil lari lebih kencang dibandingkan dengan ${baik} yang pergerakannya amat lambat. Meski berjalan dengan pelan. namun ${baik} masih tetap bersemangat untuk mengikuti balap lari ini.

Ketika mendekati garis finish, ${jahat} memutuskan untuk beristirahat di bawah pohon yang rindang. ${jahat} yakin kalau ${baik} tidak akan bisa menyusulnya.

"Ah dia kan jalannya saja lambat," ujar si ${jahat}.

Tanpa sadar, ${jahat} malah ${paw} di bawah pohon rindang tersebut. ${jahat} tidak menyadari saat dia ${paw}, ${baik} sudah berhasil melewatinya dan sekarang posisi ${baik} lebih dekat dari garis finish. ${jahat} sudah berusaha untuk berlari dengan cepat, tapi dia tetap tidak bisa menyusul ${baik} yang tiba tepat waktu di garis finish.</p>
    `;
    });
