const startBtn = document.getElementById("start-btn");
const lock = document.getElementById("lock");
const startScreen = document.getElementById("start-screen");
const puzzleScreen = document.getElementById("puzzle-screen");

startBtn.onclick = () => {
    lock.style.animation = "shake 0.4s ease";

    setTimeout(() => {
        lock.querySelector(".shackle").style.animation = "unlock 0.45s forwards";
    }, 400);

    setTimeout(() => {
        startScreen.classList.add("hidden");
        puzzleScreen.classList.remove("hidden");
    }, 900);
};

const redirectUrl = "https://disk.yandex.ru/d/22jMbLlH0ij0mg";

document.getElementById("check-btn").onclick = () => {
    let ok = true;

    const name = document.getElementById("input-name").value.trim().toLowerCase();
    const age = Number(document.getElementById("input-age").value);
    const birth = document.getElementById("input-birth").value.trim();

    if (name !== "дмитрий") {
        document.getElementById("status-name").textContent = "Неверно";
        document.getElementById("status-name").className = "status err";
        ok = false;
    } else {
        document.getElementById("status-name").textContent = "Верно!";
        document.getElementById("status-name").className = "status ok";
    }

    if (age !== 31) {
        document.getElementById("status-age").textContent = "Неверно";
        document.getElementById("status-age").className = "status err";
        ok = false;
    } else {
        document.getElementById("status-age").textContent = "Верно!";
        document.getElementById("status-age").className = "status ok";
    }

    if (birth !== "07.12.1994") {
        document.getElementById("status-birth").textContent = "Неверно";
        document.getElementById("status-birth").className = "status err";
        ok = false;
    } else {
        document.getElementById("status-birth").textContent = "Отлично!";
        document.getElementById("status-birth").className = "status ok";
    }

    if (ok) {
        setTimeout(() => {
            window.location.href = redirectUrl;
        }, 600);
    }
};
