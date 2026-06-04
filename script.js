const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.getElementById("contactBtn")
.addEventListener("click", function(){

    alert("Terima kasih telah mengunjungi portofolio saya.");

});

const items = document.querySelectorAll(".card, .project");

window.addEventListener("scroll", () => {

    items.forEach(item => {

        const posisi = item.getBoundingClientRect().top;

        if(posisi < window.innerHeight - 100){

            item.style.opacity = "1";
            item.style.transform = "translateY(0)";
        }

    });

});

items.forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(40px)";
    item.style.transition = "0.6s";

});