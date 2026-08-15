const yesButton = document.querySelector(".yes");
const noButton = document.querySelector(".no");
const cat = document.querySelector(".cat");
const planButton = document.querySelector(".plan");
const thought = document.querySelector(".thought");

const activityStep = document.querySelector(".step-activity");
const dateStep = document.querySelector(".step-date");
const timeStep = document.querySelector(".step-time");
const confirmStep = document.querySelector(".step-confirm");

const activityInput = document.querySelector("#activityInput");
const dateInput = document.querySelector("#dateInput");
const timeInput = document.querySelector("#timeInput");

const activityContinue = document.querySelector(".activityContinue");
const dateContinue = document.querySelector(".dateContinue");
const timeContinue = document.querySelector(".timeContinue");

const summary = document.querySelector(".summary");
const confirmButton = document.querySelector(".confirm");

const finalScreen = document.querySelector(".final-screen");

const finalActivity = document.querySelector("#finalActivity");
const finalDate = document.querySelector("#finalDate");
const finalTime = document.querySelector("#finalTime");


let noCount = 0;

let positionY = 0;
let velocityY = 0;

let rotation = 0;
let angularVelocity = 0;

let animationRunning = false;


// =========================================
// BUTONUL DA
// =========================================

yesButton.addEventListener("click", () => {

    cat.src = "assets/cat6.png";

    yesButton.style.display = "none";

    noButton.style.display = "none";

    thought.style.display = "none";

    planButton.style.display = "inline-block";

});


// =========================================
// BUTONUL NU
// =========================================

noButton.addEventListener("click", () => {

    noCount++;


    if (noCount === 1) {
        cat.src = "assets/cat2.png";
    }

    if (noCount === 2) {
        cat.src = "assets/cat3.png";
    }

    if (noCount === 3) {
        cat.src = "assets/cat4.png";
    }

    if (noCount >= 4) {
        cat.src = "assets/cat5.png";
    }


    if (animationRunning) {
        return;
    }


    velocityY = -750;


    const direction =
        Math.random() < 0.5 ? -1 : 1;


    const randomAngles = [
        23,
        45,
        90,
        100,
        135,
        180,
        270,
        360,
        450,
        540
    ];


    const randomAngle =
        randomAngles[
            Math.floor(Math.random() * randomAngles.length)
        ];


    const targetRotation =
        rotation + randomAngle * direction;


    angularVelocity =
        (targetRotation - rotation) / 0.8;


    animationRunning = true;


    let lastTime = performance.now();


    function animate(currentTime) {

        const deltaTime = Math.min(
            (currentTime - lastTime) / 1000,
            0.033
        );

        lastTime = currentTime;


        velocityY += 1800 * deltaTime;

        positionY += velocityY * deltaTime;

        rotation += angularVelocity * deltaTime;


        angularVelocity *= Math.pow(
            0.97,
            deltaTime * 60
        );


        const targetY = noCount * 70;


        if (positionY >= targetY) {

            positionY = targetY;


            if (Math.abs(velocityY) > 150) {

                velocityY *= -0.18;

                angularVelocity *= 0.6;

            } else {

                velocityY = 0;

                angularVelocity = 0;

                animationRunning = false;


                noButton.style.transform =
                    `translate3d(0, ${positionY}px, 0) rotate(${rotation}deg)`;


                if (noCount >= 4) {

                    fallAway();

                    return;
                }


                return;
            }
        }


        noButton.style.transform =
            `translate3d(0, ${positionY}px, 0) rotate(${rotation}deg)`;


        requestAnimationFrame(animate);
    }


    requestAnimationFrame(animate);

});


// =========================================
// CĂDEREA FINALĂ
// =========================================

function fallAway() {

    animationRunning = true;

    let lastTime = performance.now();

    velocityY = 100;


    const direction =
        Math.random() < 0.5 ? -1 : 1;


    const randomAngles = [
        90,
        180,
        270,
        360,
        450,
        540,
        720
    ];


    const randomAngle =
        randomAngles[
            Math.floor(Math.random() * randomAngles.length)
        ];


    angularVelocity =
        randomAngle * direction / 0.7;


    function fall(currentTime) {

        const deltaTime = Math.min(
            (currentTime - lastTime) / 1000,
            0.033
        );

        lastTime = currentTime;


        velocityY += 2200 * deltaTime;

        positionY += velocityY * deltaTime;

        rotation += angularVelocity * deltaTime;


        angularVelocity *= Math.pow(
            0.99,
            deltaTime * 60
        );


        noButton.style.transform =
            `translate3d(0, ${positionY}px, 0) rotate(${rotation}deg)`;


        if (positionY > window.innerHeight) {

            noButton.style.opacity = "0";

            animationRunning = false;

            return;
        }


        requestAnimationFrame(fall);

    }


    requestAnimationFrame(fall);

}


// =========================================
// PLANIFICĂ ÎNTÂLNIREA
// =========================================

planButton.addEventListener("click", () => {

    planButton.style.display = "none";

    activityStep.style.display = "block";

});


// =========================================
// ACTIVITATE → DATA
// =========================================

activityContinue.addEventListener("click", () => {

    const activity =
        activityInput.value.trim();


    if (activity === "") {

        activityInput.focus();

        return;
    }


    activityStep.style.display = "none";

    dateStep.style.display = "block";

});


// =========================================
// DATA → ORĂ
// =========================================

dateContinue.addEventListener("click", () => {

    const selectedDate =
        dateInput.value;


    if (selectedDate === "") {

        dateInput.focus();

        return;
    }


    const year =
        selectedDate.split("-")[0];


    if (year !== "2026") {

        dateInput.value = "";

        dateInput.focus();

        return;
    }


    dateStep.style.display = "none";

    timeStep.style.display = "block";

});


// =========================================
// ORĂ → CONFIRMARE
// =========================================

timeContinue.addEventListener("click", () => {

    const selectedTime =
        timeInput.value;


    if (selectedTime === "") {

        timeInput.focus();

        return;
    }


    const activity =
        activityInput.value.trim();


    const selectedDate =
        dateInput.value;


    summary.innerHTML =
        `
        💕 <strong>${activity}</strong>
        <br><br>
        📅 ${selectedDate}
        <br>
        🕐 ${selectedTime}
        `;


    timeStep.style.display = "none";

    confirmStep.style.display = "block";

});


// =========================================
// CONFIRMARE → DISCORD + ECRAN FINAL
// =========================================

confirmButton.addEventListener("click", async () => {

    const activity =
        activityInput.value.trim();


    const selectedDate =
        dateInput.value;


    const selectedTime =
        timeInput.value;


    // =========================================
    // TRIMITEM DATELE LA SERVER
    // =========================================

    try {

        const response = await fetch(
            "/api/confirm-meeting",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    activity: activity,
                    date: selectedDate,
                    time: selectedTime
                })
            }
        );


        const result =
            await response.json();


        if (!response.ok || !result.success) {

            console.error(
                "Eroare Discord:",
                result.error
            );

            return;
        }


        console.log(
            "Întâlnirea a fost trimisă pe Discord."
        );


    } catch (error) {

        console.error(
            "Nu s-a putut contacta serverul:",
            error
        );

        return;
    }


    // =========================================
    // ECRAN FINAL
    // =========================================

    finalActivity.textContent =
        activity;


    finalDate.textContent =
        selectedDate;


    finalTime.textContent =
        selectedTime;


    cat.src = "assets/cat6.png";


    confirmStep.style.display = "none";


    yesButton.style.display = "none";

    noButton.style.display = "none";

    planButton.style.display = "none";


    finalScreen.style.display = "block";

});