
function upDate(image) {
    document.getElementById("preview").src = image.src;

    document.getElementById("preview").alt = image.alt;
}

function undo() {
    document.getElementById("preview").src =
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900";

    document.getElementById("preview").alt =
    "Beautiful mountain landscape";
}
