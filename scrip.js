document.addEventListener("DOMContentLoaded", function() {
    const navLinks = document.querySelectorAll("nav a[href^='#']");
    navLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault();
            const destino = document.querySelector(this.getAttribute("href"));
            if (destino) {
                destino.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    const proyectos = document.querySelectorAll(".proyecto");
    proyectos.forEach(proyecto => {
        proyecto.addEventListener("mouseenter", () => {
            proyecto.style.transform = "scale(1.05)";
            proyecto.style.transition = "0.3s ease";
        });
        proyecto.addEventListener("mouseleave", () => {
            proyecto.style.transform = "scale(1)";
        });
    });

});
