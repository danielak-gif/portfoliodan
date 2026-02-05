document.addEventListener("DOMContentLoaded", () => {

    const menuBtn = document.querySelector(".header-menu-mobile");
    const menu = document.querySelector(".header-menu");
    const icon = menuBtn.querySelector(".material-symbols-outlined");
    const links = menu.querySelectorAll("a");

    // sécurité : si un élément manque, on sort
    if (!menuBtn || !menu || !icon) return;

    // Ouvrir / fermer le menu
    menuBtn.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("active");
        icon.textContent = isOpen ? "close" : "menu";
        document.body.classList.toggle("menu-open", isOpen);
    });

    // Fermer le menu quand on clique sur le lien 
    links.forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.remove("active");
            icon.textContent = "menu";
            document.body.classList.remove("menu-open");
        });
    });

    // Optionnel : fermer le menu si on repasse en desktop
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            menu.classList.remove("active");
            icon.textContent = "menu";
            document.body.classList.remove("menu-open");
        }
    });

});