const RED = 77;
const GREEN = 85;
const BLUE = 95;
const LIGHT_GREEN = 254;
const LIGHT_BLUE = 250;
const NIGHT_RED = 26;
const NIGHT_GREEN = 32;
const NIGHT_BLUE = 38;
const NIGHT_BACKGROUND = "#1a2026";
const LIGHT_BACKGROUND = "#fffefa";

const APP = document.getElementById("app");
const TEXT_AREA = document.getElementById("area");
const THEME_SELECT = document.getElementsByClassName("dropdown position-fixed bottom-0 end-0 mb-3 me-3 bd-mode-toggle")[0];
const HEADER = document.getElementsByTagName("header")[0];
const FAILED = document.getElementById("failed");
const PROGRESS_BAR = document.getElementById("progress-bar")

let inactivityInterval = null;
let progressBarUpdateInterval = null;
let changeColorInterval = null;
let writingTimePassed = 0;
let blur = 0;
let timePassed = 0;
let red = RED;
let linearGreen = LIGHT_GREEN;
let linearBlue = LIGHT_BLUE;
let linearRed = NIGHT_RED

function showApp() {
    APP.classList.add("d-flex", "flex-column");
    HEADER.style.display = "none";
    THEME_SELECT.style.display = "none";
}

function hideApp() {
    APP.style.display = "none";
    APP.classList.remove("d-flex",);
    HEADER.style.display = "block";
    THEME_SELECT.style.display = "block";
}

function reloadApp() {
    clearIntervals();
    resetProgressBar();
    clearApp();
    hideFailed();
    showApp();
    APP.scrollTop = 0;
    document.getElementById("start-again").style.display = "none";
    document.getElementById("start-again").disabled = true;
    document.getElementById("download-button").style.display = "none";
    document.getElementById("download-button").disabled = true;
}

function showFailed() {
    FAILED.classList.add("d-flex",);
    HEADER.style.display = "none";
    THEME_SELECT.style.display = "none";
}

function hideFailed() {
    FAILED.style.display = "none";
    FAILED.classList.remove("d-flex");
    HEADER.style.display = "block";
    THEME_SELECT.style.display = "block";
}

function updateProgressBar() {
    writingTimePassed += 0.1;
    PROGRESS_BAR.style.width = `${(writingTimePassed / 300) * 100}%`;
    if (writingTimePassed >= 300) {
        clearIntervals();
        endWritingSession();
    }
}

function endWritingSession() {
    document.getElementById("progress-bar-container").style.display = "none";
    document.getElementById("start-again").style.display = "block";
    document.getElementById("start-again").disabled = false;
    document.getElementById("download-button").style.display = "inline";
    document.getElementById("download-button").disabled = false;
    setupDownload();
}

function resetProgressBar() {
    document.getElementById("progress-bar-container").style.display = "block";
    writingTimePassed = 0;
    PROGRESS_BAR.style.width = "0%";
    PROGRESS_BAR.style.background = `rgb(${RED}, ${GREEN}, ${BLUE})`;
}

function fail() {
    hideApp();
    showFailed();
}

function clearIntervals() {
    clearInterval(changeColorInterval);
    clearInterval(inactivityInterval);
    clearInterval(progressBarUpdateInterval);
}

function resetAppBackground() {
    if (APP.classList.contains("nightmode")) {
        APP.style.background = NIGHT_BACKGROUND;
    } else {
        APP.style.background = LIGHT_BACKGROUND;
    }

    APP.style.filter = "blur(0px)";
}

function clearApp() {
    resetAppBackground();
    hideApp();
    TEXT_AREA.value = "";
    clearIntervals();
}

function exitApp() {
    clearApp();
    resetProgressBar();
}

function switchColorMode() {
    if (APP.classList.contains("nightmode")) {
        APP.classList.remove("nightmode");
        APP.style.background = LIGHT_BACKGROUND;
    } else {
        APP.classList.add("nightmode");
        APP.style.background = NIGHT_BACKGROUND;
    }
}

function setupDownload() {
    const text = TEXT_AREA.value;
    const textFile = new Blob([text], { type: "text/plain" });
    const fileName = "text-file.txt";

    downloadLink = document.getElementById("download-link")
    downloadLink.download = fileName;
    downloadLink.href = window.URL.createObjectURL(textFile);
}

function downloadFile() {
    downloadLink = document.getElementById("download-link").click()
}

function clearDownloadLink() {
    downloadLink = document.getElementById("download-link")
    downloadLink.download = "";
    downloadLink.href = "";
}

function updateInactivity() {
    if (timePassed++ >= 10) {
        clearApp();
        fail();
    }
}

function changeColors() {
    blur += 0.03;
    red += 5;
    APP.style.filter = `blur(${blur}px)`;
    ++linearRed
    --linearGreen
    --linearBlue
    if (APP.classList.contains("nightmode")) {
        let sideColor = `rgb(${linearRed}, ${NIGHT_GREEN}, ${NIGHT_BLUE})`;
        APP.style.background = `linear-gradient(${sideColor}, ${NIGHT_BACKGROUND}, ${sideColor})`;
    } else {
        let sideColor = `rgb(255, ${linearGreen}, ${linearBlue})`;
        APP.style.background = `linear-gradient(${sideColor}, ${LIGHT_BACKGROUND}, ${sideColor})`;
    }
    PROGRESS_BAR.style.background = `rgb(${red}, ${GREEN},${BLUE})`;
}

APP.addEventListener("keydown", (event) => {

        if (writingTimePassed < 300) {
            clearIntervals();
            blur = 0;
            timePassed = 0;
            red = RED;
            linearRed = NIGHT_RED
            linearGreen = LIGHT_GREEN;
            linearBlue = LIGHT_BLUE;

            changeColorInterval = setInterval(changeColors, 150);
            progressBarUpdateInterval = setInterval(updateProgressBar, 100);
            inactivityInterval = setInterval(updateInactivity, 1000);
        }
    }
)


