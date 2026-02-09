// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");

// Click Envelope

envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";

    setTimeout( () => {
        document.querySelector(".letter-window").classList.add("open");
    },50);
});

// Logic to move the NO btn

// noBtn.addEventListener("mouseover", () => {
//     const min = 150;
//     const max = 150;

//     const distance = Math.random() * (max - min) + min;
//     const angle = Math.random() * Math.PI * 2;

//     let moveX = Math.cos(angle) * distance;
//     let moveY = Math.sin(angle) * distance;

//     // Get button dimensions and current position
//     const btnRect = noBtn.getBoundingClientRect();
//     const btnWidth = btnRect.width;
//     const btnHeight = btnRect.height;
//     const noWrapper = noBtn.parentElement;
//     const wrapperRect = noWrapper.getBoundingClientRect();

//     // Calculate new position relative to wrapper
//     const newX = moveX;
//     const newY = moveY;

//     // Clamp to keep button within wrapper's boundaries with padding
//     const padding = 10;
//     const maxX = window.innerWidth - wrapperRect.left - btnWidth - padding;
//     const minX = -wrapperRect.left + padding;
//     const maxY = window.innerHeight - wrapperRect.top - btnHeight - padding;
//     const minY = -wrapperRect.top + padding;

//     moveX = Math.max(minX, Math.min(newX, maxX));
//     moveY = Math.max(minY, Math.min(newY, maxY));

//     noBtn.style.transition = "transform 0.3s ease";
//     noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
// });

// Logic to make YES btn to grow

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

    catImg.src = "cat_dance.gif";

    document.querySelector(".letter-window").classList.add("final");

    buttons.style.display = "none";

    finalText.style.display = "block";
});
