function toggleMenu() {
    const navMenu = document.getElementById("navMenu");
    navMenu.classList.toggle("nav-hidden");
}


const menuLinks = document.querySelectorAll("#navMenu a");

menuLinks.forEach((link) => {
    link.addEventListener("click", () => {

        const navMenu = document.getElementById("navMenu");

        if (window.innerWidth <= 600) {
            navMenu.classList.add("nav-hidden");
        }

    });
});

window.onscroll = function () {
    toggleTopButton();
    revealSections();
};

function toggleTopButton() {

    const topBtn = document.getElementById("topBtn");

    if (!topBtn) return;

    if (
        document.body.scrollTop > 200 ||
        document.documentElement.scrollTop > 200
    ) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
}

function scrollToTop() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

function revealSections() {

    const sections = document.querySelectorAll(".animated-section");

    sections.forEach((section) => {

        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < window.innerHeight - 100) {

            section.classList.add("visible");

        }

    });

}

revealSections();


const voltarTopo = document.getElementById("voltar-topo");

if(voltarTopo){

    voltarTopo.addEventListener("click", ()=>{

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    });

}