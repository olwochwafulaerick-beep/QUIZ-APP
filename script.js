
//buttons for submiting 

const one = document.getElementById("one");
const two = document.getElementById("two");
const three = document.getElementById("three");
const four = document.getElementById("four");
const five = document.getElementById("five");
const six = document.getElementById("six");

const qsn1 = document.getElementById("qsn1");
const qsn2 = document.getElementById("qsn2");
const qsn3 = document.getElementById("qsn3");
const qsn4 = document.getElementById("qsn4");
const qsn5 = document.getElementById("qsn5");
const qsn6 = document.getElementById("qsn6");

const bar = document.querySelector("progress");
const yourscore = document.querySelector("span");
const final = document.getElementById("congradulate");

const score = []

let allscore = 0
let overalscore = (allscore * 100)

function collectscore1(){
    if(document.getElementById("question1").checked){
        score.push(1)
    }

}

function collectscore2(){
    if(document.getElementById("question2").checked){
        score.push(1)
    }

}

function collectscore3(){
    if(document.getElementById("question3").checked){
        score.push(1)
    }

}

function collectscore4(){
    if(document.getElementById("question4").checked){
        score.push(1)
    }

}

function collectscore5(){
    if(document.getElementById("question5").checked){
        score.push(1)
    }

}

function collectscore6(){
    if(document.getElementById("question6").checked){
        score.push(1)
    }

}


function displayelements(a,b){
    a.style.display = "block";
    b.style.display = "none";
    
}

one.addEventListener("click",function(){
    collectscore1();
    displayelements(qsn2,qsn1);
    updatebar();
})

two.addEventListener("click",function(){
    collectscore2();
    displayelements(qsn3,qsn2);
    updatebar();
})

three.addEventListener("click",function(){
    collectscore3();
    displayelements(qsn4,qsn3);
    updatebar();
})

four.addEventListener("click",function(){
    collectscore4();
    displayelements(qsn5,qsn4);
    updatebar();
})

five.addEventListener("click",function(){
    collectscore5();
    displayelements(qsn6,qsn5);
    updatebar();
})

six.addEventListener("click",function(){
    collectscore6();
    displayelements(final,qsn6);
    updatebar();
    function lastly(){
        document.getElementById("remarks").innerHTML = `YOUR SCORE <br> ${((score.length * 100)/6).toFixed(0)}%`

    }
    lastly();
})

function updatebar(){
    bar.value = (score.length * 100)/6;
    yourscore.innerHTML = `${((score.length * 100)/6).toFixed(0)}%`;

}


 