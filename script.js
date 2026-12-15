
function upDate(previewPic) {
    console.log("Image selected");

    let preview = document.getElementById("preview");

    preview.style.backgroundImage = "url('" + previewPic.src + "')";
    preview.textContent = previewPic.alt;
    preview.setAttribute("aria-label", previewPic.alt);
}

function undo() {
    let preview = document.getElementById("preview");

    preview.style.backgroundImage = "none";
    preview.textContent = "Hover over or focus on an image to display it here.";
    preview.setAttribute("aria-label", "Image preview");
}

function addTabIndex() {
    console.log("Page loaded - adding tabindex");

    let images = document.querySelectorAll("#gallery img");

    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
    }
}
