 
// MY PROFILE PHOTOGRAPHS

const photos = [
    "WhatsApp Image 2026-12-01 at 14.56.10.jpeg",
    "WhatsApp Image 2026-11-30 at 21.29.11.jpeg"
];

let currentPhoto = 0;

// GET IMAGE ELEMENT
const profilePhoto =
    document.getElementById("profilePhoto");

// FUNCTION TO DISPLAY NEXT IMAGE
function nextPhoto() {

    currentPhoto++;

    if (currentPhoto >= photos.length) {
        currentPhoto = 0;
    }

    profilePhoto.src = photos[currentPhoto];
}

// FUNCTION TO DISPLAY PREVIOUS IMAGE
function previousPhoto() {

    currentPhoto--;

    if (currentPhoto < 0) {
        currentPhoto = photos.length - 1;
    }

    profilePhoto.src = photos[currentPhoto];
}
