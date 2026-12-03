// 1. Main heading
function enlargeHeading() {
    const large = document.getElementById("main-heading");
    large.style.transition = "0.3s";
    large.style.transform = "scale(1.05)";
    large.style.color = "#198754";
}

function resetHeading() {
    const large = document.getElementById("main-heading");
    large.style.transition = "0.3s";
    large.style.transform = "scale(1)";
    large.style.color = "";
}

// 2. Images
function liftPicMental() {
    const img = document.getElementById("pic-mental");
    img.style.transition = "0.3s";
    img.style.transform = "translateY(-6px)";
}

function resetPicMental() {
    const img = document.getElementById("pic-mental");
    img.style.transition = "0.3s";
    img.style.transform = "translateY(0)";
}

function liftPicPhysical() {
    const img = document.getElementById("pic-physical");
    img.style.transition = "0.3s";
    img.style.transform = "translateY(-6px)";
}

function resetPicPhysical() {
    const img = document.getElementById("pic-physical");
    img.style.transition = "0.3s";
    img.style.transform = "translateY(0)";
}

function liftPicLifestyle() {
    const img = document.getElementById("pic-lifestyle");
    img.style.transition = "0.3s";
    img.style.transform = "translateY(-6px)";
}

function resetPicLifestyle() {
    const img = document.getElementById("pic-lifestyle");
    img.style.transition = "0.3s";
    img.style.transform = "translateY(0)";
}

// 3. Statistics
function highlightStatIreland() {
    const stat = document.getElementById("stat-ireland");
    stat.style.display = "inline-block";
    stat.style.transform = "scale(1.15)";
    stat.style.color = "#0f5132";
}

function resetStatIreland() {
    const stat = document.getElementById("stat-ireland");
    stat.style.transform = "scale(1)";
    stat.style.color = "";
}

function highlightStatGlobal() {
    const stat = document.getElementById("stat-global");
    stat.style.display = "inline-block";
    stat.style.transform = "scale(1.15)";
    stat.style.color = "#0f5132";
}

function resetStatGlobal() {
    const stat = document.getElementById("stat-global");
    stat.style.transform = "scale(1)";
    stat.style.color = "";
}

// 4. Back to Top
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}