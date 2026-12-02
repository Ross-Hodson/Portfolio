async function loadShared(id, file) {
    const response = await fetch(file);
    const html = await response.text();
    document.getElementById(id).innerHTML = html;
}

const sharedFolder = new URL("../shared/", document.currentScript.src);

loadShared("menu-placeholder", new URL("menu.html", sharedFolder));
loadShared("footer-placeholder", new URL("footer.html", sharedFolder));