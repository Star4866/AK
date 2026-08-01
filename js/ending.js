/* ===================================
   PAGE 5
=================================== */

const successIcon = document.getElementById("successIcon");
const endingTitle = document.getElementById("endingTitle");
const endingStatus = document.getElementById("endingStatus");
const achievement = document.getElementById("achievement");
const achievementTitle = document.getElementById("achievementTitle");
const endingText = document.getElementById("endingText");
const replayBtn = document.getElementById("replayBtn");

function wait(ms){

    return new Promise(resolve=>setTimeout(resolve,ms));

}

async function startEnding(){

    successIcon.style.opacity="1";

    await wait(500);

    endingTitle.style.opacity="1";

    await wait(500);

    endingStatus.style.opacity="1";

    await wait(700);

    achievement.style.opacity="1";

    await wait(600);

    achievementTitle.style.opacity="1";

    await wait(700);

    endingText.style.opacity="1";

    await wait(700);

    replayBtn.style.opacity="1";

}

replayBtn.addEventListener("click",()=>{

    location.reload();

});