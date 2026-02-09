var c = document.getElementById("myArkanoid");
var ctx = c.getContext("2d");

var radius = 10;
var x = c.width / 2;
var y = c.height - 10;

var dx = 3.5;
var dy = -3.5;

var paddlex = c.width / 2;
var paddley = c.height - 10;
var paddlew = 60;
var paddleh = 12;

var rightMove = false;
var leftMove = false;

var brickRow = 3;
var brickColumn = 5;

var brickWidth = 60;
var brickHeight = 20;
var brickPadding = 12;
var brickOffsetTop = 30;
var brickOffsetLeft = 100;

var bricks = [];

for (let i = 0; i < brickColumn; i++) {
    bricks[i] = [];
    for (let j = 0; j < brickRow; j++) {
        bricks[i][j] = { x: 0, y: 0, drawBrick: true };
    }
}

var score = 0;
var lives = 3;
var gameRunning = true;

document.addEventListener("keydown", keyDownHandler, false);
document.addEventListener("keyup", keyUpHandler, false);
document.addEventListener("mousemove", mouseMoveHandler, false);

document.getElementById("retryBtn").addEventListener("click", retryGame, false);
document.getElementById("playAgainBtn").addEventListener("click", retryGameFromPopup, false);

function keyDownHandler(e) {
    if (e.keyCode == 37) {
        leftMove = true;
    }else{
        if(e.keyCode==39){
            rightMove = true;
        }
    }
}

function keyUpHandler(e) {
    if(e.keyCode == 37) {
        leftMove = false;
    }else{
        if(e.keyCode == 39){
            rightMove = false;
        }
    }
}

function mouseMoveHandler(e) {
    var mouseRelativeX = e.clientX - c.offsetLeft;
    if(mouseRelativeX) {
        paddlex = mouseRelativeX - paddlew / 2;
    }

}

console.log("Mi variable puntoX es: " + x);
console.log("Mi variable puntoY es: " + y);
console.log("Mi variable radius es: " + radius);

function drawBall() {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2*Math.PI);
    ctx.fillStyle = "white";
    ctx.fill();
    ctx.closePath();
}

function drawPaddle() {
    ctx.beginPath();
    ctx.rect(paddlex, paddley, paddlew, paddleh);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.closePath();
}

function drawBricks() {
    for (let i = 0; i < brickColumn; i++) {
        for (let j = 0; j < brickRow; j++) {
            if(bricks[i][j].drawBrick){
                var bx= (i*(brickWidth+brickPadding))+brickOffsetLeft;
                var by= (j*(brickHeight+brickPadding))+brickOffsetTop;
                bricks[i][j].x = bx;
                bricks[i][j].y = by;
                ctx.beginPath();
                ctx.rect(bx, by, brickWidth, brickHeight);
                ctx.fillStyle = "#bf00ff";
                ctx.fill();
                ctx.closePath();
            }
        }
    }
}

function detecHits(){
    for (let i = 0 ; i < brickColumn; i++) {
        for (let j = 0; j < brickRow; j++) {
            var brick = bricks[i][j];
            if(bricks[i][j].drawBrick){
                if(x > brick.x - radius && x < brick.x + brickWidth + radius && y > brick.y - radius && y < brick.y + brickHeight + radius){
                    dy = -dy;
                    bricks[i][j].drawBrick = false;
                    score++;
                    if(score == brickColumn*brickRow){
                        showWinnersPopup();
                    }
                }
            }
        }
    }
}

function drawScore(){
    ctx.font = "18px Arial";
    ctx.fillStyle = "white";
    ctx.fillText("Score: " + score, 10, 20);
}

function drawLives(){
    ctx.font = "18px Arial";
    ctx.fillStyle = "white";
    ctx.fillText("Lives: " + lives, c.width - 100, 20);
}

function draw() {
    ctx.clearRect(0, 0, c.width, c.height);
    drawBricks();
    drawBall();
    drawPaddle();
    drawScore();
    drawLives();
    detecHits();

    if (!gameRunning) {
        return;
    }

    if (x + dx > c.width - radius || x + dx < radius) {
        dx = -dx;
    }

    if (y + dy < radius) {
        dy = -dy;
    } else {
        if (y + dy > c.height - radius) {
            if (x > paddlex && x < paddlex + paddlew) {
                dy = -dy;
            } else {
                lives--;
                if (lives < 1) {
                    gameOver();
                    return;
                } else {
                    x = c.width / 2;
                    y = c.height - 10;
                    dx = 3.5;
                    dy = -3.5;
                    paddlex = c.width  / 2;
                }
            }
        }
    }

    if (leftMove && paddlex > 0) {
        paddlex -= 8;
    } 

    if (rightMove && paddlex < c.width - paddlew) {
        paddlex += 8;
    }

    x += dx;
    y += dy;

    requestAnimationFrame(draw);
}

function gameOver() {
    document.getElementById("myArkanoidGameOver").style.display = "block";
    document.getElementById("retryBtn").style.display = "block";
}

function showWinnersPopup() {
    gameRunning = false;
    document.getElementById("winnersPopup").style.display = "flex";
}

function retryGameFromPopup() {
    document.getElementById("winnersPopup").style.display = "none";
    resetGame();
    gameRunning = true;
    draw();
}

function resetGame() {
    x = c.width / 2;
    y = c.height - 10;
    dx = 3.5;
    dy = -3.5;
    paddlex = c.width / 2;
    score = 0;
    lives = 3;
    
    for (let i = 0; i < brickColumn; i++) {
        for (let j = 0; j < brickRow; j++) {
            bricks[i][j].drawBrick = true;
        }
    }
}

function retryGame() {
    resetGame();
    gameRunning = true;
    document.getElementById("myArkanoidGameOver").style.display = "none";
    document.getElementById("retryBtn").style.display = "none";
    
    draw();
}

draw();