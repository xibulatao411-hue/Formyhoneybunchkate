
/* PASSWORD */

const correctPassword = "12082026";

function unlock() {
    const password = document.getElementById("password");
    const error = document.getElementById("error");

    if (password.value !== correctPassword) {
        error.textContent = "Incorrect password. Try again, Kate. ♡";
        password.value = "";
        return;
    }

    error.textContent = "";

    document.getElementById("lockScreen").classList.add("hide");

    setTimeout(() => {
        document.getElementById("lockScreen").style.display = "none";
        startIntro();
    }, 900);
}

/* ENTER KEY */

document.getElementById("password").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        unlock();
    }
});

/* CINEMATIC INTRO */

function startIntro() {
    const intro = document.getElementById("introScreen");
    const introText = document.getElementById("introText");

    intro.style.display = "flex";

    const messages = [
        "INITIALIZING...",
        "Finding something special...",
        "Searching for someone...",
        "FOUND MY KATE.",
        "Access Granted ♡"
    ];

    let index = 0;

    function showMessage() {
        introText.classList.remove("show");

        setTimeout(() => {
            introText.textContent = messages[index];
            introText.classList.add("show");

            index++;

            if (index < messages.length) {
                setTimeout(showMessage, 1900);
            } else {
                setTimeout(openWebsite, 2200);
            }

        }, 500);
    }

    showMessage();
}

/* OPEN WEBSITE */

function openWebsite() {
    const intro = document.getElementById("introScreen");
    const main = document.getElementById("mainContent");

    intro.style.transition = "opacity 1s ease";
    intro.style.opacity = "0";

    setTimeout(() => {
        intro.style.display = "none";
        main.style.display = "block";

        setTimeout(() => {
            main.classList.add("show");
        }, 100);

    }, 1000);
}

/* 365 REASONS */

const reasons = [
    "Because there's always something new to appreciate about you.",
    "Because your presence makes ordinary moments meaningful.",
    "Because I genuinely enjoy getting to know you.",
    "Because you deserve sincerity and patience.",
    "Because your little details matter.",
    "Because conversations with you are worth making time for.",
    "Because you have your own way of making things special.",
    "Because I appreciate the person you are.",
    "Because there's still so much I want to discover about you.",
    "Because being genuine with you comes naturally.",
    "Because you deserve to feel appreciated.",
    "Because getting to know you is something I wouldn't rush."
];

let reasonCount = 1;

function nextReason() {
    const reasonText = document.getElementById("reasonText");
    const reasonNumber = document.getElementById("reasonNumber");

    reasonCount++;

    if (reasonCount > 365) {
        reasonCount = 1;
    }

    const selectedReason = reasons[(reasonCount - 1) % reasons.length];

    reasonText.style.opacity = "0";

    setTimeout(() => {
        reasonNumber.textContent =
            String(reasonCount).padStart(2, "0") + " / 365";

        reasonText.textContent = selectedReason;
        reasonText.style.opacity = "1";
    }, 250);
}
