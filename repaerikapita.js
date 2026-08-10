let score = 0;

document.getElementById("coin").onclick = function(){
    score++;
    document.getElementById("score").textContent = score;
}