/* ===================================
   PAGE 1 - BOOT SEQUENCE
=================================== */

const lines = document.querySelectorAll(".line");
const loadingFill = document.getElementById("loadingFill");
const enterBtn = document.getElementById("enterBtn");

/* Hide button */

enterBtn.style.display = "none";

/* Save original text */

lines.forEach(line => {

    line.dataset.text = line.textContent;

    line.textContent = "";

});

/* ===================================
   TYPEWRITER
=================================== */

function typeLine(element, text) {

    return new Promise(resolve => {

        let i = 0;

        function type() {

            if (i < text.length) {

                element.textContent += text.charAt(i);

                i++;

                setTimeout(type, 28);

            }

            else {

                resolve();

            }

        }

        type();

    });

}

/* ===================================
   BOOT ANIMATION
=================================== */

async function bootSystem() {

    for (let i = 0; i < lines.length; i++) {

        await typeLine(lines[i], lines[i].dataset.text);

        loadingFill.style.width = ((i + 1) / lines.length) * 100 + "%";

        await new Promise(resolve => setTimeout(resolve, 250));

    }

    enterBtn.style.display = "block";

}

bootSystem();