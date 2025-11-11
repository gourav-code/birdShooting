export function drawScore(context, score){
    context.textAlign = 'left';
    context.fillStyle = 'black';
    context.fillText('Score : ' + score, 45, 75);
    context.fillStyle = 'white';
    context.fillText('Score : ' + score, 50, 75);
    
}

export function collisionDetection(A, B){
    if( A.hitx > B.hitx + B.hitwidth ||
        A.hitx + A.hitwidth < B.hitx ||
        A.hity > B.hity + B.hitheight ||
        A.hity + A.hitheight < B.hity
    ){ return false; } // no collision
    else {
        return true; //otherwiser
    }
}

export function drawgameOver(context, score, width, height){
    context.textAlign = 'center';
    context.fillStyle = 'black';
    context.fillText('GAME OVER, Score: ' + score, width/2, height/2);

    context.fillStyle = 'white';
    context.fillText('GAME OVER, Score: ' + score, width/2 - 5, height/2 - 5);
    
    context.font = '30px Impact';
    context.fillStyle = 'yellow';
    context.fillText('Press SPACE to Restart', width/2, height/2 + 60);
    context.font = '50px Impact'; // reset font for next frame
}

export function restartGame() {
    bird = [];
    explosion = [];
    score = 0;
    gameOver = false;
    nextBirdTime = 0;
    lastTime = 0;
    animate(0);
}

export function togglePause(gameOver, isPaused) {
    if (gameOver) return; // can't pause if game is already over

    isPaused = !isPaused;

    if (!isPaused) {
        // resume the loop
        lastTime = performance.now();
        animate(lastTime);
    }
}