let start=callTime();
function callTime() {
    const end = new Date();
    return end;
};

function falsestart(){
    clearTimeout(timeid)
    document.getElementById('timed').innerText='False start';
    document.getElementById('start').hidden=false;
    document.onclick=null;
}
function over(){
    let end= callTime();
    let diff = end-start;
    document.getElementById('timed').innerText=diff+'ms';
    document.getElementById('start').hidden=false;
    document.getElementById('start').innerText='Play again'
    document.onclick=null;
}

function endRound(){
    document.getElementById('thebod').style='background-color:green;';
    document.getElementById('timed').innerText='Click';
    start = callTime();
    document.onclick=over;
    
}

function startRound(){
    event.stopPropagation();
    document.getElementById('thebod').style='background-color:red;';
    document.getElementById('start').hidden=true;
    document.getElementById('timed').innerText='Wait for green';
    document.onclick=falsestart;
    timeid=setTimeout(endRound, 5000+ Math.random()*(2000-300));
}

