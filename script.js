import { Floor } from "./floor.js";
import { Bullet } from "./bullet.js";
import { Player } from "./player.js";
import { Bird } from "./bird.js";
import { drawScore, drawgameOver, restartGame, togglePause, collisionDetection } from "./util.js";

const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const canvas1 = document.getElementById("canvasHitBox");
const collisionCTX = canvas1.getContext("2d");
canvas1.width = window.innerWidth;
canvas1.height = window.innerHeight;

let interval = 2000;
let lastTime = 0;
let nextBirdTime = 10;
let bird = [];
let explosion = [];
let bullets = [];
let score = 0;
let gameOver = false;
let isPaused = false;
let direction = "right";
let motion = false;
const floorSpeed = 0;
const floorHeight = 70;
const maxHeightForBird = 20;
let fire = false;
ctx.font = '50px Impact';
let fps = 60;
let bulletInterval = 10000/fps;
let lastbullet = 0;


// window.addEventListener('click', (clickCoord)=> {
    
//     const detectedColor = collisionCTX.getImageData(clickCoord.x, clickCoord.y, 1, 1);
//     const pointColor = detectedColor.data;
//     bird.forEach( tmp => {
//         if(pointColor[0] == tmp.color[0] && pointColor[1] == tmp.color[1] && pointColor[2] == tmp.color[2]){
//             tmp.marked = true;
//             score++;
//             explosion.push(new Explosion(tmp.x, tmp.y, tmp.width));
//         }
//     });
// });

window.addEventListener('keydown', (e) => {
    if (gameOver && e.key === ' ') {
        restartGame();
    } else if (!gameOver && e.key === ' ') {
        togglePause(gameOver, isPaused);
    }
    if( e.key === 'p' ){
        // backgroundMusic.pause();
    }
    if( e.key === 'f'){
        fire = true;
    }

    if(e.key === "ArrowLeft"){ 
        direction = "left";
        motion = true;

    }
    if(e.key === "ArrowRight"){
        direction = 'right';
        motion = true;
    }
    if(e.key === "ArrowDown"){
        direction = 'down';
        motion = true;
    }
    if(e.key === "ArrowUp"){
        direction = 'up';
        motion = true;
    }
});

window.addEventListener('keyup', (e) => {
    if(e.key === 'f'){
        fire = false;
    }
    if(e.key === "ArrowLeft"){ 
        direction = 'right';
        motion = false;

    }
    else if(e.key === "ArrowRight"){
        direction = 'right';
        motion = false;
    }
    else if(e.key === "ArrowDown"){
        direction = 'right';
        motion = false;
    }
    else if(e.key === "ArrowUp"){
        direction = 'right';
        motion = false;
    }
});

// const backgroundMusic = document.getElementById("bgMusic");
// backgroundMusic.volume = 0.5;
// backgroundMusic.play().catch(err => console.log("Autoplay blocked:", err));



class Explosion{
    constructor(x,y,size){
        this.image = new Image();
        this.image.src = 'boom.png';
        this.spriteWidth = 200;
        this.spriteHeight = 179;
        this.size = size;
        this.x = x;
        this.y = y;
        this.frame = 0;
        this.newImageInterval = 100;
        this.currTime = 0;
        this.marked = true;

    }
    update(deltaTime, gameOver){
        if(this.currTime > this.newImageInterval){
            this.frame > 4 ? this.marked = false : this.frame++;
            this.currTime = 0;
        }
        this.currTime += deltaTime;
    }
    draw(context){
        context.drawImage(this.image, this.frame*this.spriteWidth, 0,
            this.spriteWidth, this.spriteHeight, this.x, this.y,
            this.size, this.spriteHeight);
    }
}

const floor = new Floor(floorHeight);
const player = new Player(floorHeight);

function animate(timestamp){
    
    if (isPaused) return; // stop updating while paused
    ctx.clearRect(0,0,canvas.width,canvas.height);
    collisionCTX.clearRect(0,0,canvas.width,canvas.height);
    let deltaTime = timestamp - lastTime;
    lastTime = timestamp;
    nextBirdTime += deltaTime;
    player.update(motion, direction);
    if(fire && (timestamp - lastbullet >= bulletInterval)){
        bullets.push(player.shoot());
        lastbullet = timestamp;
    }
    if(nextBirdTime > interval){
        bird.push(new Bird(maxHeightForBird, floorHeight));
        nextBirdTime = 0;
    }
    bullets.forEach(tmp => {
        tmp.update();
        for (const tmpBird of bird){
            if(collisionDetection(tmpBird, tmp)){
                tmpBird.marked = true;
                tmp.marked = true;
                score++;
                explosion.push(new Explosion(tmpBird.x, tmpBird.y, tmpBird.width));
                break;
            }
        }
    });
    bullets = bullets.filter(tmp => !tmp.marked);
    for (const tmpBird of bird){
        if(collisionDetection(tmpBird, player)){
            tmpBird.marked = true;
            gameOver = true;
            break;
        }
    }
    bird = bird.filter(obj => !obj.marked);
    
    drawScore(ctx, score);
    [...bird, ...explosion].forEach(tmp => tmp.update(deltaTime, gameOver));
    [...bird, ...explosion].forEach(tmp => tmp.draw(ctx));
    floor.draw(ctx);
    player.draw(ctx,collisionCTX, gameOver);
    bullets.forEach(tmp => tmp.draw(ctx, collisionCTX));
    if(!gameOver) requestAnimationFrame(animate);  
    else drawgameOver(ctx, score, canvas.width, canvas.height);

}

animate(0);