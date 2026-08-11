```javascript
/* =========================================================
   MOTU'S FINAL BIRTHDAY WISH
   Made with ❤️
========================================================= */


/* =========================================================
   LOADER
========================================================= */

window.addEventListener("load", function () {

    setTimeout(function () {

        const loader =
            document.getElementById("loader");

        loader.classList.add("hidden");

    }, 2400);

});


/* =========================================================
   START MAGIC
========================================================= */

function startMagic() {

    createHeartExplosion();

    setTimeout(() => {

        document
            .querySelector(".love-section")
            .scrollIntoView({
                behavior: "smooth"
            });

    }, 700);

}


/* =========================================================
   HEART EXPLOSION
========================================================= */

function createHeartExplosion() {

    const hearts = [
        "❤️",
        "💕",
        "💗",
        "💖",
        "💘",
        "💝",
        "💓",
        "✨",
        "🌸"
    ];

    for (let i = 0; i < 50; i++) {

        const heart =
            document.createElement("div");

        heart.innerHTML =
            hearts[
                Math.floor(
                    Math.random() *
                    hearts.length
                )
            ];

        heart.style.position = "fixed";

        heart.style.left = "50%";

        heart.style.top = "50%";

        heart.style.zIndex = "20000";

        heart.style.pointerEvents = "none";

        heart.style.fontSize =
            `${Math.random() * 25 + 15}px`;

        const angle =
            Math.random() * Math.PI * 2;

        const distance =
            Math.random() * 400 + 100;

        const x =
            Math.cos(angle) * distance;

        const y =
            Math.sin(angle) * distance;

        heart.animate(
            [
                {
                    transform:
                        "translate(-50%, -50%) scale(0)",

                    opacity: 1
                },

                {
                    transform:
                        `translate(
                            calc(-50% + ${x}px),
                            calc(-50% + ${y}px)
                        )
                        scale(1.4)`,

                    opacity: 0
                }
            ],
            {
                duration:
                    Math.random() * 1200 + 900,

                easing:
                    "cubic-bezier(.17,.67,.3,1)"
            }
        );

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 2500);

    }

}


/* =========================================================
   SECRET ENVELOPES
========================================================= */

const envelopeMessages = {

    1: {

        emoji: "💌",

        title: "Secret #1",

        message:
            "If you ever wonder whether someone is thinking about you... the answer is probably yes. And if it's me, the answer is DEFINITELY yes. ❤️"

    },

    2: {

        emoji: "💗",

        title: "Secret #2",

        message:
            "You don't need to be productive today. You don't need to do anything impressive. Your only job today is to rest, recover and let yourself be loved. 🌷"

    },

    3: {

        emoji: "💝",

        title: "Secret #3",

        message:
            "Dear Jaan, this fracture may have temporarily slowed your steps, but it cannot slow your dreams. You will get back on your feet, literally and emotionally. And when you do, there will be so many beautiful places waiting for you. 🦋❤️"

    }

};


function openEnvelope(number) {

    const data =
        envelopeMessages[number];

    document.getElementById("modalEmoji")
        .textContent = data.emoji;

    document.getElementById("modalTitle")
        .textContent = data.title;

    document.getElementById("modalMessage")
        .textContent = data.message;

    document.getElementById("messageModal")
        .classList.add("active");

    createHeartExplosion();

}


/* =========================================================
   CLOSE MODAL
========================================================= */

function closeModal() {

    document.getElementById("messageModal")
        .classList.remove("active");

}


document
    .getElementById("messageModal")
    .addEventListener(
        "click",
        function (event) {

            if (event.target === this) {

                closeModal();

            }

        }
    );


document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            closeModal();

        }

    }
);


/* =========================================================
   MAGIC TOOLBOX
========================================================= */

const magicTools = {

    hug: {

        emoji: "🤗",

        message:
            "INFINITE HUG ACTIVATED! 🤗❤️ Wrap yourself in the softest blanket and imagine the biggest hug ever."

    },

    smile: {

        emoji: "😊",

        message:
            "Smile generator says: Motu is officially too cute to be allowed to be sad for more than 5 minutes. 😌💕"

    },

    strength: {

        emoji: "⚡",

        message:
            "STRENGTH POTION ACTIVATED! ⚡ You are allowed to heal slowly. You are allowed to rest. You are allowed to have bad days. Keep going, beautiful. 🌷"

    },

    love: {

        emoji: "❤️",

        message:
            "LOVE BOOSTER: 1000000% ❤️ Side effects include random smiles, warm feelings and remembering that someone cares about you enormously."

    }

};


function magicTool(tool) {

    const selected =
        magicTools[tool];

    showMagicMessage(
        selected.emoji,
        selected.message
    );

    createHeartExplosion();

}


/* =========================================================
   MAGIC TOAST
========================================================= */

let toastTimeout;


function showMagicMessage(
    emoji,
    message
) {

    const toast =
        document.getElementById(
            "magicMessage"
        );

    const emojiElement =
        document.getElementById(
            "magicEmoji"
        );

    const textElement =
        document.getElementById(
            "magicText"
        );

    emojiElement.textContent =
        emoji;

    textElement.textContent =
        message;

    toast.classList.add("active");

    clearTimeout(toastTimeout);

    toastTimeout =
        setTimeout(() => {

            toast.classList.remove(
                "active"
            );

        }, 6000);

}


/* =========================================================
   RANDOM LITTLE WISHES
========================================================= */

const randomMessages = [

    "Motu, please remember: you are loved more than you know. ❤️",

    "Jaan, your smile is still one of my favourite things. 💕",

    "Healing takes time. Be gentle with yourself. 🌷",

    "One day you'll look back and say: I got through that. 🦋",

    "Rest today. Adventures can wait for you. ✨",

    "You're doing better than you think, Motu. ❤️",

    "Your only mission today: stay cozy. 🥹",

    "Tiny progress is still progress. 🌱"

];


setInterval(() => {

    if (Math.random() > 0.65) {

        const message =
            randomMessages[
                Math.floor(
                    Math.random() *
                    randomMessages.length
                )
            ];

        showMagicMessage(
            "💌",
            message
        );

    }

}, 15000);


/* =========================================================
   CLICK ANYWHERE = LITTLE HEART
========================================================= */

document.addEventListener(
    "click",
    function (event) {

        if (
            event.target.closest("button") ||
            event.target.closest(".envelope")
        ) {
            return;
        }

        const heart =
            document.createElement("div");

        heart.textContent = "💗";

        heart.style.position = "fixed";

        heart.style.left =
            event.clientX + "px";

        heart.style.top =
            event.clientY + "px";

        heart.style.zIndex = "20000";

        heart.style.pointerEvents =
            "none";

        heart.animate(
            [
                {
                    transform:
                        "translate(-50%, -50%) scale(0.5)",

                    opacity: 1
                },

                {
                    transform:
                        "translate(-50%, -120px) scale(1.5)",

                    opacity: 0
                }
            ],
            {
                duration: 900,

                easing: "ease-out"
            }
        );

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 1000);

    }
);


/* =========================================================
   CONSOLE EASTER EGG
========================================================= */

console.log(
    "%c❤️ Hello, Motu ❤️",
    "font-size:30px;color:#e94e83;font-weight:bold;"
);

console.log(
    "%cThis isn't just a website. It's one final birthday wish. 💕",
    "font-size:16px;color:#b83268;"
);

console.log(
    "%cSecret developer message: You are VERY loved. ❤️",
    "font-size:18px;color:#d13d70;"
);
```
