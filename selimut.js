var yakin = confirm("Apakah Kamu Yakin Ingin Membuka Form di page ini ?");
    if (yakin) {
        alert('Selamat Membuat Form Sendiri');
        var paw = prompt("Tuliskan (contoh: hutan savannah, hutan bakau, hutan hujan tropis):", "hutan savannah");
        var pow = prompt("Tuliskan apa mau mu (contoh: bangun, olahraga, menggambar):", "ke tiduran");
        // tampilkan teks di console (tidak menghapus form)
        console.log(">>> Kamu berhasil membuka halaman Formulir <<<");
    } else {
         window.location = "https://id.m.wikipedia.org/wiki/Bima_Sakti";
    }