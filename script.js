/* =========================================
   ESPERAR A QUE CARGUE LA PÁGINA
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       PANTALLA DE ENTRADA
    ====================================== */

    const intro =
        document.getElementById("intro");

    const enterButton =
        document.getElementById("enterButton");

    enterButton.addEventListener("click", () => {

        intro.classList.add("hidden");

        createHeartExplosion();

    });


    /* =====================================
       CREAR CORAZONES
    ====================================== */

    const heartsContainer =
        document.getElementById(
            "hearts-container"
        );

    const heartTypes = [
        "❤️",
        "💕",
        "💖",
        "💗",
        "💓",
        "💞",
        "💘",
        "💝",
        "💟",
        "❣️"
    ];


    function createFloatingHeart(){

        const heart =
            document.createElement("div");

        heart.className =
            "floating-heart";

        heart.innerHTML =
            heartTypes[
                Math.floor(
                    Math.random()
                    * heartTypes.length
                )
            ];

        heart.style.left =
            Math.random() * 100 + "%";

        heart.style.fontSize =
            (15 + Math.random() * 35)
            + "px";

        heart.style.animationDuration =
            (5 + Math.random() * 8)
            + "s";

        heart.style.animationDelay =
            Math.random() * 2 + "s";

        heartsContainer.appendChild(
            heart
        );

        setTimeout(() => {

            heart.remove();

        }, 15000);

    }


    setInterval(
        createFloatingHeart,
        350
    );


    /* =====================================
       EXPLOSIÓN DE CORAZONES
    ====================================== */

    function createHeartExplosion(){

        for(let i = 0; i < 35; i++){

            setTimeout(() => {

                createFloatingHeart();

            }, i * 70);

        }

    }


    /* =====================================
       ESTRELLAS
    ====================================== */

    const starsContainer =
        document.getElementById(
            "stars-container"
        );

    for(let i = 0; i < 90; i++){

        const star =
            document.createElement("div");

        star.className = "star";

        star.innerHTML = "✦";

        star.style.left =
            Math.random() * 100 + "%";

        star.style.top =
            Math.random() * 100 + "%";

        star.style.fontSize =
            (5 + Math.random() * 12)
            + "px";

        star.style.animationDelay =
            Math.random() * 3 + "s";

        starsContainer.appendChild(
            star
        );

    }


    /* =====================================
       CONTADOR
    ====================================== */

    /*
       ⚠️ CAMBIA ESTA FECHA

       Ejemplo:

       new Date("2026-02-14T00:00:00")

       Pon aquí la fecha en la que
       comenzaron su relación.
    */

    const startDate =
        new Date(
            "2026-01-01T00:00:00"
        );


    function updateCounter(){

        const now =
            new Date();

        let difference =
            now - startDate;

        if(difference < 0){

            difference = 0;

        }


        const totalSeconds =
            Math.floor(
                difference / 1000
            );


        const days =
            Math.floor(
                totalSeconds / 86400
            );


        const hours =
            Math.floor(
                (totalSeconds % 86400)
                / 3600
            );


        const minutes =
            Math.floor(
                (totalSeconds % 3600)
                / 60
            );


        const seconds =
            totalSeconds % 60;


        document.getElementById(
            "days"
        ).textContent = days;


        document.getElementById(
            "hours"
        ).textContent = hours;


        document.getElementById(
            "minutes"
        ).textContent = minutes;


        document.getElementById(
            "seconds"
        ).textContent = seconds;

    }


    updateCounter();

    setInterval(
        updateCounter,
        1000
    );


    /* =====================================
       BOTÓN DE SORPRESA
    ====================================== */

    const surpriseButton =
        document.getElementById(
            "surpriseButton"
        );

    const secretMessage =
        document.getElementById(
            "secretMessage"
        );


    surpriseButton.addEventListener(
        "click",
        () => {

            secretMessage.classList.add(
                "show"
            );

            createHeartExplosion();

            surpriseButton.textContent =
                "❤️ Mi corazón es tuyo";

        }
    );


    /* =====================================
       CORAZÓN AL HACER CLICK
    ====================================== */

    document.addEventListener(
        "click",
        (event) => {

            if(
                event.target.tagName ===
                "BUTTON"
            ){

                return;

            }


            const heart =
                document.createElement(
                    "div"
                );

            heart.innerHTML =
                heartTypes[
                    Math.floor(
                        Math.random()
                        * heartTypes.length
                    )
                ];

            heart.style.position =
                "fixed";

            heart.style.left =
                event.clientX + "px";

            heart.style.top =
                event.clientY + "px";

            heart.style.fontSize =
                "25px";

            heart.style.pointerEvents =
                "none";

            heart.style.zIndex =
                "99999";


            document.body.appendChild(
                heart
            );


            heart.animate(

                [

                    {
                        transform:
                            "translate(-50%,-50%) scale(.5)",

                        opacity:1
                    },

                    {
                        transform:
                            "translate(-50%,-150px) scale(1.8)",

                        opacity:0
                    }

                ],

                {

                    duration:900,

                    easing:"ease-out"

                }

            );


            setTimeout(() => {

                heart.remove();

            },900);

        }
    );


    /* =====================================
       REPRODUCTOR DE MÚSICA
    ====================================== */

    const music =
        document.getElementById(
            "music"
        );


    /*
       Algunos navegadores bloquean
       la reproducción automática.

       Por eso dejamos que la persona
       pulse Play manualmente.
    */

    if(music){

        music.volume = 0.65;

    }


});
