/* ===================================
   PAGE 3 - FRIENDSHIP ANALYSIS
=================================== */

const analysisTitle = document.querySelector(".analysis-title");

const statRows = document.querySelectorAll(".stat");

const humourBar = document.querySelector(".humour");
const travelBar = document.querySelector(".travel");
const foodieBar = document.querySelector(".foodie");

const overall = document.querySelector(".overall");

const letterBtn = document.getElementById("letterBtn");

/* ===================================
   INITIAL STATE
=================================== */

analysisTitle.style.opacity = "0";

statRows.forEach(stat=>{

    stat.style.opacity="0";

});

overall.style.opacity="0";

letterBtn.style.display="none";

/* ===================================
   WAIT
=================================== */

function wait(ms){

    return new Promise(resolve=>setTimeout(resolve,ms));

}

/* ===================================
   START ANALYSIS
=================================== */

async function startAnalysis(){

    analysisTitle.style.opacity = "1";

    analysisTitle.textContent = "SCANNING USER...";

    await wait(1200);

    analysisTitle.textContent = "READING PERSONALITY...";

    await wait(1200);

    analysisTitle.textContent = "VERIFYING FRIENDSHIP...";

    await wait(1200);

    analysisTitle.textContent = "ANALYSIS COMPLETE ✓";

    await wait(1000);

    /* Loyalty */

    statRows[0].style.opacity = "1";

    await wait(600);

    /* Humour */

    statRows[1].style.opacity = "1";

    humourBar.style.width = "80%";

    await wait(700);

    /* Traveller */

    statRows[2].style.opacity = "1";

    travelBar.style.width = "100%";

    await wait(700);

    /* Foodie */

    statRows[3].style.opacity = "1";

    foodieBar.style.width = "99%";

    await wait(700);

    /* Chaos */

    statRows[4].style.opacity = "1";

    await wait(900);

    /* Overall */

    overall.style.opacity = "1";

    await wait(600);

    letterBtn.style.display = "block";

}