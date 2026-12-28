const kotak = document.querySelector('#cari');
const kartu= document.querySelectorAll('article');
kotak.addEventListener('input', function() {
    const kata= kotak.value.toLowerCase();
    kartu.forEach(function(satu) {
        const judul= satu.querySelector('h2').textContent.toLowerCase();
        satu.hidden = !judul.includes(kata);
    });
});
