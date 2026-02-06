let gameSeq = [];
let userSeq = [];
let btns = ["yellow","red","purple","green"];
let gamestart = false;
let level=0;

let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
    //console.log("game started");
    if(gamestart==false){
    console.log("game is started");
    gamestart=true;
    levelUp();
    };
});

function userFlash(btn){
    btn.classList.add("userflash")
     setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}
function gameFlash(btn){
    btn.classList.add("gameflash");
    setTimeout(function(){
        btn.classList.remove("gameflash");
    },250);
}

function levelUp(){
    userSeq=[];
    level++;
    h2.innerText = `Level ${level}`;
    let randIndx=Math.floor(Math.random()*3);
    let randColor = btns[randIndx];
    let randBtn = document.querySelector(`.${randColor}`);
    //console.log(randBtn);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

function checkAns(idx){
    //console.log("curr level:",level);
    //idx=level-1;
    if(userSeq[idx]==gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp,1000);
         //levelUp();
        }
    }
    else{
        h2.innerHTML =`Game Over!Your score was <b>${level}</b> press any key to start.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        reset();
    }
}
function btnPress(){
    //console.log(this);
    let btn = this;
    userFlash(btn);
    userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    //console.log(userSeq);
    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    gamestart=false;
    gameSeq = [];
    userSeq=[];
    level=0;
}