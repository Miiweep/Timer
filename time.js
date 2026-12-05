const startScreen = document.getElementById("startScreen");
const swScreen = document.getElementById("stopwatchScreen");
const cdScreen = document.getElementById("countdownScreen");
const swMode = document.getElementById("stopwatchMode");
const cdMode = document.getElementById("countdownMode");
const swBack =document.getElementById("swBack");
const cdBack =document.getElementById("cdBack");
const swDisplay =document.getElementById("swDisplay");
const swStart =document.getElementById("swStart");
const swReset =document.getElementById("swReset");
const cdDisplay =document.getElementById("cdDisplay");
const cdStart =document.getElementById("cdStart");
const cdContinue =document.getElementById("cdContinue");
const cdStop =document.getElementById("cdStop");
const cdReset =document.getElementById("cdReset");
const alarm = new Audio('sounds/universfield-ringtone.mp3');
alarm.loop=true;
let timerId =null;
let isRunning = false;
let seconds =0;
let cdCounter =0; //elapsed time
let cdTimerId =null; // positive integer that uniquely identifies that timer
let cdRunning = false;



swMode.addEventListener("click",function showSWS(){
    startScreen.classList.add("hidden");
    swScreen.classList.remove("hidden");
    document.body.classList.add("bg-stopwatchScreen");
})

cdMode.addEventListener("click",function showCDS(){
    startScreen.classList.add("hidden");
    cdScreen.classList.remove("hidden");
    document.body.classList.add("bg-countdownScreen");
})

swBack.addEventListener("click",function goStartScreen(){
    startScreen.classList.remove("hidden");
    swScreen.classList.add("hidden");
    document.body.classList.remove("bg-stopwatchScreen");
})

cdBack.addEventListener("click",function goStartScreen(){
    startScreen.classList.remove("hidden");
    cdScreen.classList.add("hidden");
    document.body.classList.remove("bg-countdownScreen");
})
//stopwatch 
swStart.addEventListener("click",function startTime(){
    if(isRunning){
        swStart.textContent ="Continue";
        clearInterval(timerId);
        isRunning=false;
    }else{
        timerId=setInterval(function (){
            seconds++;
            const secs = (seconds%60)+"";
            const mins = Math.floor((seconds%3600)/60)+"";
            const hrs =(Math.floor(seconds/3600))+"";
            const padsec = secs.padStart(2,"0");
            const padmin = mins.padStart(2,"0");
            const padhrs =hrs.padStart(2,"0");
            swDisplay.textContent=padhrs+":"+padmin+":"+padsec;
        },1000);
        isRunning = true;
        swStart.textContent ="Stop"
    }
})

swReset.addEventListener("click",function resetTime(){
    swStart.textContent ="Start";
    clearInterval(timerId);
    isRunning =false;
    seconds =0;
    swDisplay.textContent="00:00:00";
})


const hours =document.getElementById("hours");
const sec =document.getElementById("sec");
const min =document.getElementById("min");

//create option dropdown and connect to select in html
function selectTime(select,max){
for(let i=0;i<max;i++){
    const option =document.createElement("option");
    option.value = i;
    let text=String(i).padStart(2,"0");
    option.textContent = text;
    select.appendChild(option);
}
}

selectTime(hours,24);
selectTime(min,60);
selectTime(sec,60);

function updateDisplay(){
    const updateHour = hours.value.padStart(2,"0");
    const updateMin = min.value.padStart(2,"0");
    const updateSec = sec.value.padStart(2,"0");
    cdDisplay.textContent =updateHour+":"+updateMin+":"+updateSec;
    
}

hours.addEventListener("change",updateDisplay);
sec.addEventListener("change", updateDisplay);
min.addEventListener("change", updateDisplay);

function buttonDisplay(state){
   if(state ==="counting"){
        cdStart.disabled = true;
        cdContinue.disabled =true;
        cdStop.disabled =false;
        cdReset.disabled=false;
        hours.disabled=true;
        sec.disabled=true;
        min.disabled=true;
   }else if(state ==="paused"){
        cdStop.disabled =true;
        cdStart.disabled=true;
        cdContinue.disabled=false;
        cdReset.disabled=false;
        hours.disabled=true;
        sec.disabled=true;
        min.disabled=true;
   }else if(state==="idle"){
        cdStart.disabled=false;
        cdReset.disabled=false;
        cdContinue.disabled=true;
        cdStop.disabled=true;
        hours.disabled=false;
        sec.disabled=false;
        min.disabled=false;
   }
}

buttonDisplay("idle");

//cancle sound
function cancleSound(){
    alarm.pause();
    alarm.currentTime=0;
}

// countdown timer tick
function cdTick(){
    if(cdCounter>0){ 
    cdCounter--;
    }
     cdDisplay.textContent= buildCDTimeLive(cdCounter);
        if(cdCounter <=0){
            clearInterval(cdTimerId);
            cdTimerId = null;
            buttonDisplay("idle");
            alarm.play();
        }
    
}

cdStart.addEventListener("click",function countdown(){
    cdCounter =Number(hours.value)*3600 +Number(min.value)*60+Number(sec.value);//total seconds
    if(cdCounter===0){
        return;//stops the function right there so pressing start won't do anything
    }
    cdDisplay.textContent=buildCDTimeLive(cdCounter);//dropdown match so it start at 5 the second time not 4
    if(cdTimerId){
        clearInterval(cdTimerId);
    }
     cdTimerId=setInterval(cdTick,1000);
    buttonDisplay("counting");
    cancleSound();

})

cdStop.addEventListener("click", function stopCountDown(){
    clearInterval(cdTimerId);
    cdTimerId = null;
    buttonDisplay("paused");
    console.log(cdCounter);
})

cdContinue.addEventListener("click", function continueCD(){
    cdTimerId = setInterval(cdTick,1000);
    buttonDisplay("counting");
})

cdReset.addEventListener("click",function resetCountDown(){
    clearInterval(cdTimerId);
    cdTimerId =null;
    cdCounter =0;
    cdDisplay.textContent="00"+":"+"00"+":"+"00";
    buttonDisplay("idle");
    cancleSound();
})

//the function name could be called format time
function buildCDTimeLive(totalSeconds){
    // compute three pieces from totalSeconds;
    const cdDisplayHour = Math.floor(totalSeconds/3600);
    const cdDisplayMin = Math.floor((totalSeconds%3600)/60);
    const cdDisplaySec =Math.floor(totalSeconds%60);
    //pad
    const padcdHours = String(cdDisplayHour).padStart(2,"0");
    const padcdMin = String(cdDisplayMin).padStart(2,"0");
    const padcdSec =String(cdDisplaySec).padStart(2,"0");
    //return padded pieces joined with :

    return padcdHours+":"+padcdMin+":"+padcdSec;
}

   