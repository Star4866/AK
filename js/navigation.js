/* ===================================
   PAGE REFERENCES
=================================== */

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");
const page4 = document.getElementById("page4");
const page5 = document.getElementById("page5");

/* ===================================
   PAGE 1 → PAGE 2
=================================== */

enterBtn.addEventListener("click",()=>{

    page1.style.display="none";
    page2.style.display="flex";

    startErrorScreen();

});

/* ===================================
   PAGE 2 → PAGE 3
=================================== */

overrideBtn.addEventListener("click",()=>{

    page2.style.display="none";
    page3.style.display="flex";

    startAnalysis();

});

/* ===================================
   PAGE 3 → PAGE 4
=================================== */

letterBtn.addEventListener("click",()=>{

    page3.style.display="none";
    page4.style.display="flex";

    startLetter();

});

/* ===================================
   PAGE 4 → PAGE 5
=================================== */

endingBtn.addEventListener("click",()=>{

    page4.style.display="none";
    page5.style.display="flex";

     startEnding();

});