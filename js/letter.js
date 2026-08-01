/* ===================================
   PAGE 4 - LETTER
=================================== */

const typedLetter = document.getElementById("typedLetter");
const cursor = document.getElementById("cursor");
const endingBtn = document.getElementById("endingBtn");

/* ===================================
   LETTER
=================================== */

const letter = `Dear Meri Jerry ke Berry,

This will be the first time I am writing something solely for you, so I hope you like it.
Sabse pehle toh, wishing you a very happy friendship day 💙💙.

You know I never even in my dreams thought that one day I would end up having a male friend, even though i always wanted one. Well but if today I would have to thank someone because of whom today we're both best friends, then that would surely be my bestie and your girlfriend, Sanjana. Cause if it were not for you falling in love with her, maybe we would not be where we are today.

But yeah, I must say ki you are definitely a damn good friend. You are just you....
Like you don't make me feel bad for not talking enough
You talk when i don't.... you listen when i wanna talk.
And you know even though our friendship started because of Sanjana, but you make sure that I know that now it is not just for her. Like you don't leave me out just because Sanjana's not in town. You still spend time with me. 

So thank you for still being my friend, when i don't talk much.
Thank you for not letting me feel left out.
And thank you for not judging me on the basis of what someone else said.

That's it for now. Keep being the amazing friend that you are.
Love you Bro/Jiju (Platonically only) `;


/* ===================================
   WAIT
=================================== */

function wait(ms){

    return new Promise(resolve=>setTimeout(resolve,ms));

}

/* ===================================
   TYPEWRITER
=================================== */

async function startLetter(){

    typedLetter.textContent="";

    endingBtn.style.display="none";

    for(let i=0;i<letter.length;i++){

        typedLetter.textContent+=letter.charAt(i);

        await wait(22);

    }

    cursor.style.display="none";

    endingBtn.style.display="block";

}

const executionOverlay = document.getElementById("executionOverlay");
const executionFill = document.getElementById("executionFill");
const executionPercent = document.getElementById("executionPercent");

endingBtn.addEventListener("click", async ()=>{

    executionOverlay.style.display="flex";

    for(let i=0;i<=100;i++){

        executionFill.style.width=i+"%";

        executionPercent.textContent=i+"%";

        await wait(18);

    }

   page4.style.display = "none";
page5.style.display = "flex";
});