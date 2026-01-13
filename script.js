// Future enhancements
console.log("VP Pashu Khadya Website Loaded");
function setLang(lang) {
    document.querySelectorAll("[data-en]").forEach(el => {
        el.innerText = el.getAttribute("data-" + lang);
    });
}
function sendWhatsAppOrder() {
    let name = document.getElementById("name").value;
    let product = document.getElementById("product").value;
    let qty = document.getElementById("qty").value;

    let msg = `Hello VP Pashu Khadya,%0AName: ${name}%0AProduct: ${product}%0AQuantity: ${qty}`;
    window.open(`https://wa.me/9195XXXXXXXX?text=${msg}`, "_blank");
}
function toggleMenu() {
    const nav = document.getElementById("mainNav");
    nav.classList.toggle("show");
}
document.querySelectorAll("#mainNav a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("mainNav").classList.remove("show");
    });
});

