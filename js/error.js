/* ===================================
   PAGE 2 - ERROR ANIMATION
=================================== */

const warningIcon = document.querySelector(".warning-icon");
const errorTitle = document.querySelector(".error-title");
const errorLines = document.querySelectorAll(".error-message p");
const overrideBtn = document.getElementById("overrideBtn");

/* Hide Everything Initially */

warningIcon.style.opacity = "0";
errorTitle.style.opacity = "0";
overrideBtn.style.opacity = "0";

errorLines.forEach(line=>{

    line.style.opacity = "0";

});

/* ===================================
   SMALL WAIT FUNCTION
=================================== */

function wait(ms){

    return new Promise(resolve=>setTimeout(resolve,ms));

}

/* ===================================
   START ERROR ANIMATION
=================================== */

async function startErrorScreen(){

    warningIcon.style.opacity = "1";

    await wait(300);

    errorTitle.style.opacity = "1";

    await wait(450);

    for(const line of errorLines){

        line.style.opacity = "1";

        await wait(350);

    }

    await wait(300);

    overrideBtn.style.opacity = "1";

}