function showApp() {
    const app = document.getElementsByClassName("app")[0];
    app.style.display = "flex";
    app.classList.add("d-flex");
    app.classList.add("justify-content-between");
    const header = document.getElementsByTagName("header")[0];
    header.style.display = "none";
    const themeSelect = document.getElementsByClassName("dropdown position-fixed bottom-0 end-0 mb-3 me-3 bd-mode-toggle")[0];
    themeSelect.style.display = "none";
}

function hideApp() {
    const app = document.getElementsByClassName("app")[0];
    app.style.display = "none";
    app.classList.remove("d-flex");
    const header = document.getElementsByTagName("header")[0];
    header.style.display = "block";

    const themeSelect = document.getElementsByClassName("dropdown position-fixed bottom-0 end-0 mb-3 me-3 bd-mode-toggle")[0];
    themeSelect.style.display = "block";
}

function switchColors() {
    const app = document.getElementsByClassName("app")[0];

    if (app.classList.contains("nightmode")) {
        app.classList.remove("nightmode");
    } else {
        app.classList.add("nightmode");
    }
}

let time = null;
let timePassed = 0;

const app = document.getElementsByClassName("app")[0];
app.addEventListener("keydown", (event) => {
        clearInterval(time);
        timePassed = 0;
        time = setInterval(() => {
            console.log(timePassed++)
            if (timePassed >= 5) {
                console.log("END");
                clearInterval(time);
                hideApp();
                clearText();
            }
        }, 1000);

    }
)

function clearText() {
    document.getElementById("area").value = "";
}

//app.addEventListener("keydown", (event) => {
//        clearInterval(time);
//        timePassed = 0;
//    }
//)

