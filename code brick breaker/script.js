let board;
let boardWidth  = 500;
let boardHeight=  500;
let context;

let playerWidth  = 80;
let playerHeight = 10;

let playerVelocityX = 10;

let player = {
    x: boardWidth/2 - playerWidth/2,
    y: boardHeight - playerHeight - 5,
    width: playerWidth,
    height: playerHeight,
    velocityX : playerVelocityX
}

let ballWidth = 10;
let ballHeight = 10;
let ballVelocityX = 1.5;
let ballVelocityY = 1;

let ball = {
    x: boardWidth/2,
    y:boardHeight/2,
    height: ballHeight,
    width: ballWidth,
    velocityX : ballVelocityX,
    velocityY : ballVelocityY
}

let blockArray = [];
let blockWidth = 50;
let blockHeight = 10;
let blockColumns = 8;
let blockRows = 3;
let blockMaxRows = 10;
let blockCount = 0;

let blockX = 15;
let blockY = 45;

let score = 0;
let gameOver = false;






window.onload = function(){
    board = document.getElementById("board");
    board.height = boardHeight;
    board.width = boardWidth;
    context = board.getContext('2d');

   

    requestAnimationFrame(update);
    document.addEventListener("keydown",movePlayer);

    createBlock();

}

function update(){
    requestAnimationFrame(update);
    if (gameOver){
        return;
    }
    context.clearRect(0,0,board.width,board.height);
    context.fillStyle = "lightgreen";
    context.fillRect(player.x,player.y,player.width,player.height);
    
    context.fillStyle = "white";
    ball.x += ball.velocityX;
    ball.y += ball.velocityY;
    context.fillRect(ball.x,ball.y,ballWidth,ballHeight);

    if(ball.y <= 0){
        ball.velocityY *= -1;
    }else if(ball.x <=0 || (ball.x + ball.width) >= boardWidth){
        ball.velocityX *= -1;
    }else if(ball.y + ball.height >= boardHeight){
        context.font = "20px sand-serif";
        context.fillText("Game Over: Press 'Space' to Restart",80,400);
        gameOver = true;
    }
    if(topCollision(ball,player) || bottomCollision(ball,player)){
        ball.velocityY *= -1;
    }else if(leftCollision(ball,player) || rightCollision(ball,player)){
        ball.velocityX *= -1;

    }
    context.fillStyle = "skyblue";
    for(let i=0;i<blockArray.length;i++){
        let block = blockArray[i];
        if(!block.break){
            if(topCollision(ball,block) || bottomCollision(ball,block)){
                block.break = true;
                ball.velocityY *= -1;
                blockCount -= 1;
                score += 100;
            }else if(leftCollision(ball,block) || rightCollision(ball,block)){
                block.break = true;
                ball.velocityX *= -1;
                blockCount -=1;
                score += 100;
            }
            context.fillRect(block.x,block.y,blockWidth,blockHeight);

        }
    }

    if(blockCount == 0){
        blockRows = Math.min(blockRows + 1, blockMaxRows);
        score += 100*blockRows*blockColumns;
        createBlock();
    }
    context.font = "20px sans-serif";
    context.fillText(score,10,25);

}

function outOfBounds(position){8132 
    return (position < 0 || position + playerWidth > boardWidth);
}



function movePlayer(e){
    if(gameOver){
        if(e.code == "Space"){
            resetGame();
        }
    }
    if(e.code == "ArrowLeft"){
        let nextPlayerX = player.x - player.velocityX;
        if(!outOfBounds(nextPlayerX)){
            player.x = nextPlayerX;
        }
    }else if(e.code == "ArrowRight"){
        let nextPlayer = player.x + player.velocityX;
        if(!outOfBounds(nextPlayer)){
        player.x = nextPlayer;
        }
    }
}

function detectCollision(a,b){
    return a.x < b.x + b.width &&
           a.x + a.width > b.x &&
           a.y < b.y + b.height &&
           a.y + a.height > b.y;
}

function topCollision(ball,block){
     return detectCollision(ball,block) && (ball.y + ball.height) >= block.y;
}

function bottomCollision(ball,block){
    return detectCollision(ball,block) && (block.y + block.height) >= ball.y;

}

function leftCollision(ball,block){
    return detectCollision(ball,block) && (ball.x + ball.width) >= block.x;
}

function rightCollision(ball,block){
    return detectCollision(ball,block) && (block.x + block.width) >= ball.x;
}

function createBlock(){
    blockArray = [];
    for(let c=0;c<blockColumns;c++){
        for(let r=0;r<blockRows;r++){
           let block = {
            x: blockX + c*blockWidth + c*10,
            y: blockY + r*blockHeight + r*10,
            width:blockWidth,
            height: blockHeight,
            break:false

            }
            blockArray.push(block);
        }
    }
   blockCount = blockArray.length;

}

function resetGame(){
    gameOver = false;

    ball = {
    x: boardWidth/2,
    y:boardHeight/2,
    height: ballHeight,
    width: ballWidth,
    velocityX : ballVelocityX,
    velocityY : ballVelocityY
}

player = {
    x: boardWidth/2 - playerWidth/2,
    y: boardHeight - playerHeight - 5,
    width: playerWidth,
    height: playerHeight,
    velocityX : playerVelocityX
}

blockArray = [];
blockRows = 3;
score = 0;
createBlock();

}