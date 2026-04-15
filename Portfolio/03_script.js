// Scroll Animation
const elements = document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {
    elements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            el.classList.add("show");
        }
    });
});

// Popup
function openImage(img) {
    document.getElementById("popup").style.display = "flex";
    document.getElementById("popup-img").src = img.src;
}

function closeImage() {
    document.getElementById("popup").style.display = "none";
}

// Dark Mode
document.getElementById("toggle").onclick = () => {
    document.body.classList.toggle("light");
};

// Particles
particlesJS("particles-js", {
    particles: {
        number: { value: 80 },
        size: { value: 3 }
    }
});