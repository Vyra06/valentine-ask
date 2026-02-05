// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");
const flipbookContainer = document.getElementById("flipbook-container");
const flipbookGallery = document.getElementById("flipbook-gallery");
const videoPlaceholder = document.getElementById("video-placeholder");

// Click envelope

envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";

    setTimeout( () => {
        document.querySelector(".letter-window").classList.add("open");
    },50);
})

// Logic to make YES btn grow

let yesScale = 1;

yesBtn.style.position = "relative"
yesBtn.style.transformOrigin = "center center";
yesBtn.style.transition = "transform 0.3s ease";

noBtn.addEventListener("click", () => {
    yesScale += 2;

    if (yesBtn.style.position !== "fixed") {
        yesBtn.style.position = "fixed";
        yesBtn.style.top = "50%";
        yesBtn.style.left = "50%";
        yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
    }else{
        yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
    }
});

// YES is clicked

yesBtn.addEventListener("click", () => {
    title.textContent = "Yippeeee!";

    catImg.src = "images/cat_dance.gif";

    document.querySelector(".letter-window").classList.add("final");

    buttons.style.display = "none";

    finalText.style.display = "block";

    if (flipbookContainer) {
        flipbookContainer.style.display = "flex";
    }

    if (videoPlaceholder) {
        videoPlaceholder.style.display = "flex";
    }
});

// Flipbook gallery
const flipbookImages = [
    "images/IMG_0663.jpeg",
    "images/IMG_1091.jpeg",
    "images/IMG_1387.jpeg",
    "images/IMG_1417.jpeg",
    "images/IMG_1760.jpeg",
    "images/IMG_1870.jpeg",
    "images/IMG_2009.jpeg",
    "images/IMG_4309.jpeg",
    ,
    
];

if (flipbookGallery) {
    const rotations = [16, -1, -19, 6, -8];
    flipbookImages.forEach((src, index) => {
        const img = document.createElement("img");
        img.src = src;
        img.alt = `Flipbook photo ${index + 1}`;
        img.style.setProperty("--r", `${rotations[index % rotations.length]}deg`);
        if (index === 0) img.classList.add("active");
        flipbookGallery.appendChild(img);
    });

    let activeIndex = 0;
    flipbookGallery.addEventListener("click", () => {
        const items = flipbookGallery.querySelectorAll("img");
        if (!items.length) return;
        items[activeIndex].classList.remove("active");
        activeIndex = (activeIndex + 1) % items.length;
        items[activeIndex].classList.add("active");
    });
}
