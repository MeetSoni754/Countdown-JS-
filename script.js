
setTimeout(function () {
    document.getElementById("welcomeBox").style.display = "block";
}, 3000);

function closeWelcome() {
    document.getElementById("welcomeBox").style.display = "none";
}


let timer;
let remainingTime;

function startTimer() {
    remainingTime = document.getElementById("secondsInput").value;

    if (remainingTime <= 0) {
        alert("Please enter valid seconds");
        return;
    }

    document.getElementById("timerDisplay").innerText = "Time: " + remainingTime;

    timer = setInterval(function () {
        remainingTime--;
        document.getElementById("timerDisplay").innerText = "Time: " + remainingTime;

        if (remainingTime === 0) {
            clearInterval(timer);
            document.getElementById("timerDisplay").innerText = "Time’s up!";
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timer);
    document.getElementById("timerDisplay").innerText = "Time: 0";
    document.getElementById("secondsInput").value = "";
}


let quotes = [
    "Keep going!",
    "Work hard, dream big!",
    "Believe in yourself!",
    "Success takes time.",
    "Never give up!"
];

let quoteIndex = 0;
document.getElementById("quoteDisplay").innerText = quotes[quoteIndex];

setInterval(function () {
    quoteIndex++;
    if (quoteIndex >= quotes.length) {
        quoteIndex = 0;
    }
    document.getElementById("quoteDisplay").innerText = quotes[quoteIndex];
}, 5000);
