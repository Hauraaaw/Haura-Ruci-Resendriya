const certificateItems = document.querySelectorAll(".certificate-item");

const certificateImages = document.getElementById("certificateImages");
const certificateTitle = document.getElementById("certificateTitle");
const certificateIssuer = document.getElementById("certificateIssuer");
const certificateDescription = document.getElementById("certificateDescription");

certificateItems.forEach((item) => {
    item.addEventListener("click", function () {

        // Menghapus status active dari semua tombol
        certificateItems.forEach((button) => {
            button.classList.remove("active");
        });

        // Memberikan status active pada tombol yang dipilih
        this.classList.add("active");

        // Mengambil informasi sertifikat
        const title = this.dataset.title;
        const issuer = this.dataset.issuer;
        const description = this.dataset.description;

        // Mengambil gambar, mendukung satu atau beberapa gambar
        let images = [];

        if (this.dataset.images) {
            images = JSON.parse(this.dataset.images);
        } else if (this.dataset.image) {
            images = [this.dataset.image];
        }

        // Memperbarui gambar preview
        certificateImages.innerHTML = "";

        images.forEach((image, index) => {
            const img = document.createElement("img");

            img.src = image;
            img.alt = `${title} certificate ${index + 1}`;

            certificateImages.appendChild(img);
        });

        // Memperbarui informasi sertifikat
        certificateTitle.textContent = title;
        certificateIssuer.textContent = issuer;
        certificateDescription.textContent = description || "";
    });
});