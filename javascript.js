let shivaji=document.getElementById("timer")
let starttime=0;
let elapsedtime=0;
let timerinterval;

function starttimer(){
    starttime=Date.now()-elapsedtime;
    timerinterval=setInterval(function(){
        elapsedtime=Date.now()-starttime;
        let minutes=Math.floor(elapsedtime/60000);
        let seconds=Math.floor((elapsedtime%60000)/1000);
        let milliseconds=(elapsedtime%1000);
        let formattedtime=`${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}.${milliseconds.toString().padStart(3,'0')}`;
        shivaji.textContent=formattedtime;
    },1000);
}

function stoptimer(){
    clearInterval(timerinterval);
}

function resettimer(){
    clearInterval(timerinterval);
    elapsedtime=0;
    shivaji.textContent='00:00:000';
}
document.getElementById('start').addEventListener('click',starttimer);
document.getElementById('stop').addEventListener('click',stoptimer);
document.getElementById('reset').addEventListener('click',resettimer);