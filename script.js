// =======================
// MATRIX EFFECT
// =======================

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars =
    "HAPPYBIRTHDAY♥";

const fontSize = 18;
const columns = canvas.width / fontSize;

const drops = [];

for (let i = 0; i < columns; i++) {
    drops[i] = 1;
}

function drawMatrix() {

    ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.fillStyle = "#ff72c7";
    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i++) {

        const text =
            chars[
                Math.floor(
                    Math.random() * chars.length
                )
            ];

        ctx.fillText(
            text,
            i * fontSize,
            drops[i] * fontSize
        );

        if (
            drops[i] * fontSize > canvas.height &&
            Math.random() > 0.97
        ) {
            drops[i] = 0;
        }

        drops[i]++;
    }
}

setInterval(drawMatrix, 40);

window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

});


// =======================
// COUNTDOWN INTRO
// =======================

const intro =
    document.getElementById("intro");

const mainContent =
    document.getElementById("main-content");

const countdown =
    document.getElementById("countdown");

const sequence = [
    "3",
    "2",
    "1",
    "READY?",
    "GO!"
];

let index = 0;

function startCountdown() {

    countdown.textContent =
        sequence[index];

    index++;

    if (index < sequence.length) {

        setTimeout(
            startCountdown,
            1000
        );

    } else {

        setTimeout(() => {

            intro.style.display = "none";

            mainContent.style.display =
                "block";

            document.body.classList.add(
                "no-scroll"
            );

        }, 1000);
    }
}

startCountdown();


// =======================
// MUSIC CONTROL
// =======================

const music =
    document.getElementById("bgMusic");

const musicBtn =
    document.getElementById("musicBtn");

let isPlaying = false;

musicBtn.addEventListener(
    "click",
    () => {

        if (!isPlaying) {

            music.play();

            musicBtn.textContent = "⏸️";

            isPlaying = true;

        } else {

            music.pause();

            musicBtn.textContent = "🎵";

            isPlaying = false;
        }
    }
);


// =======================
// OPEN LETTER
// =======================

const openLetterBtn =
    document.getElementById(
        "openLetterBtn"
    );

const letterSection =
    document.querySelector(
        ".letter-section"
    );

openLetterBtn.addEventListener("click", () => {

    letterSection.classList.remove("hidden");


    letterSection.scrollIntoView({
        behavior: "smooth"
    });

    typeLetter();

});


// =======================
// TYPEWRITER EFFECT
// =======================

const letter =
    document.getElementById(
        "letterText"
    );

const originalText =
    letter.textContent;

letter.textContent = "";

let letterIndex = 0;
let typingStarted = false;

function typeLetter() {

    if (typingStarted) return;

    typingStarted = true;

    function type() {

        if (
            letterIndex <
            originalText.length
        ) {

            letter.textContent +=
                originalText.charAt(
                    letterIndex
                );

            letterIndex++;

            setTimeout(type, 40);
        }
    }

    function type() {

    if (letterIndex < originalText.length) {

        letter.textContent += originalText.charAt(letterIndex);

        letterIndex++;

        setTimeout(type, 40);

    } else {

        document
            .getElementById("galleryBtn")
            .classList.remove("hidden");
    }
}

    type();
}



// =======================
// FALLING HEARTS
// =======================

function createHeart() {

    const heart =
        document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    heart.style.animationDuration =
        Math.random() * 3 + 4 + "s";

    document.body.appendChild(
        heart
    );

    setTimeout(() => {

        heart.remove();

    }, 7000);
}

setInterval(createHeart, 500);

const heartPhotos =
    document.querySelectorAll(
        ".heart-photo"
    );



// =======================
// GALLERY ANIMATION
// =======================

const galleryImages =
    document.querySelectorAll(
        ".gallery img"
    );

galleryImages.forEach(image => {

    image.addEventListener(
        "mouseenter",
        () => {

            image.style.transform =
                "scale(1.08)";
        }
    );

    image.addEventListener(
        "mouseleave",
        () => {

            image.style.transform =
                "scale(1)";
        }
    );

});

const galleryBtn =
    document.getElementById(
        "galleryBtn"
    );

const gallerySection =
    document.getElementById(
        "gallery"
    );

galleryBtn.addEventListener(
    "click",
    () => {

        gallerySection.scrollIntoView({
            behavior: "smooth"
        });

    }
);

document
    .getElementById("galleryBtn")
    .addEventListener(
        "click",
        () => {

            document.body.classList.remove("no-scroll");
            
            document
                .getElementById("gallery")
                .scrollIntoView({
                    behavior: "smooth"
                });

        }
    );


// =======================
// AUTO REVEAL ANIMATION
// =======================

const sections =
    document.querySelectorAll(
        ".gallery-section, .heart-section, .ending"
    );

const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.animate(
                            [
                                {
                                    opacity: 0,
                                    transform:
                                        "translateY(50px)"
                                },
                                {
                                    opacity: 1,
                                    transform:
                                        "translateY(0)"
                                }
                            ],
                            {
                                duration: 1000,
                                fill: "forwards"
                            }
                        );
                    }
                }
            );
        },
        {
            threshold: 0.2
        }
    );

sections.forEach(section => {

    section.style.opacity = "0";

    observer.observe(section);

});


// =======================
// SMOOTH SCROLL BUTTONS
// =======================

document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach(anchor => {

        anchor.addEventListener(
            "click",
            function (e) {

                e.preventDefault();

                document
                    .querySelector(
                        this.getAttribute(
                            "href"
                        )
                    )
                    .scrollIntoView({
                        behavior: "smooth"
                    });
            }
        );

    });


// =======================
// CONSOLE MESSAGE
// =======================

console.log(`
🎂 Happy Birthday Website Template
----------------------------------
Edit these files:

• index.html
  - Recipient name
  - Letter content

• assets/images/
  - Replace photos
  - Replace character image

• assets/music/
  - Replace birthday.mp3

Made with ❤️
`);

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const startHeartBtn =
            document.getElementById(
                "startHeartGallery"
            );

        const heartSection =
            document.getElementById(
                "heartGallery"
            );

        const heartPhotos =
            document.querySelectorAll(
                ".heart-photo"
            );

        if (startHeartBtn) {

            startHeartBtn.addEventListener(
                "click",
                () => {

                    
                    startHeartBtn
                        .parentElement
                        .style.display = "none";

                    heartSection
                        .classList
                        .remove("hidden");

                    heartSection
                        .scrollIntoView({
                            behavior: "smooth"
                        });

                    heartPhotos.forEach(
                        (photo, index) => {

                            setTimeout(() => {

                                photo.classList
                                    .add("show");

                            }, index * 600);

                        }
                    );

                }
            );

        }

    }
);