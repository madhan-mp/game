const submitButton = document.getElementById("btn"); 
const mes = document.getElementById("message");
const live = document.getElementById("Lives"); 
var guessNumber = Math.round(Math.random() * 100);
var lives = 10;
console.log(guessNumber);
const input = document.getElementById("guess");

submitButton.addEventListener("click",function check(){
    let guess = Number(document.getElementById('guess').value);
    if (guess == guessNumber) { 
        window.location.href="./win.html";
    } 
    else if (lives==1) { 
        window.location.href="./lose.html";
    } 
    else if(guess > guessNumber) { 
        mes.innerHTML = "your guess is too high";
    } 
    else{ 
        mes.innerHTML = "your guess is too low";
    }
    
    lives--;
    live.innerHTML = "Lives: " + lives; 
});

