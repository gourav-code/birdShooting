import { Floor } from "./floor.js";
import { Bullet } from "./bullet.js";
import { Dragon } from "./dragon.js";
import Input from "./input.js";
import { Player } from "./player.js";
import { Explosion } from "./explosion.js";
import { Bird } from "./bird.js";
import { Fireball } from "./fireball.js";
import { drawScore, drawgameOver, restartGame, togglePause, collisionDetection } from "./util.js";

window.addEventListener('load', () => {
    const canvas = document.getElementById("myCanvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    ctx.font = '50px Impact';

    const canvas1 = document.getElementById("canvasHitBox");
    const collisionCTX = canvas1.getContext("2d");
    canvas1.width = window.innerWidth;
    canvas1.height = window.innerHeight;

    class Game{
        constructor(width, height){
            this.width = width;
            this.height = height;
            this.interval = 2000;
            this.lastTime = 0;
            this.nextBirdTime = 10;
            this.bird = [];
            this.dragons = [];
            this.explosion = [];
            this.bullets = [];
            this.fireBall = [];
            this.score = 0;
            this.fireProbability = 0.006;
            this.gameOver = false;
            this.isPaused = false;
            this.floorSpeed = 0;
            this.floorHeight = 70;
            this.maxHeightForBird = 20;
            this.fire = false;
            this.fps = 60;
            this.bulletInterval = 10000/this.fps;
            this.lastbullet = 0;
            this.floor = new Floor(this.floorHeight);
            this.player = new Player(this);
            this.input = new Input(this);
        }

        addEnemy(){
            if(this.nextBirdTime > this.interval){
                this.bird.push(new Bird(this.maxHeightForBird, this.floorHeight));
                this.dragons.push(new Dragon(this.maxHeightForBird, this.floorHeight));
                this.nextBirdTime = 0;
            }
        }

        update(timestamp){
            let deltaTime = timestamp - this.lastTime;
            this.lastTime = timestamp;
            this.nextBirdTime += deltaTime;
            this.player.update(this.input.motion, this.input.direction);
            
            if(this.fire && (timestamp - this.lastbullet >= this.bulletInterval)){
                this.bullets.push(this.player.shoot());
                this.lastbullet = timestamp;
            }

            this.addEnemy();

            this.dragons.forEach(tmp => {
                if(Math.random() <= this.fireProbability){
                    const { x:tmpX, y:tmpY, sizeModifier:tmpsizeModifier} = tmp.getCoordinate();
                    this.fireBall.push(new Fireball(tmpX, tmpY, tmpsizeModifier));
                }
            });

            this.bullets.forEach(tmp => {
                tmp.update();
                tmp.hit();
            });
            this.player.collision();
            this.bullets = this.bullets.filter(tmp => !tmp.marked);
            this.fireBall = this.fireBall.filter(obj => !obj.marked);
            this.bird = this.bird.filter(obj => !obj.marked);
            this.dragons = this.dragons.filter(obj => !obj.marked);
            this.fireBall.forEach(tmp => tmp.update(deltaTime));
            [...this.bird, ...this.dragons ,...this.explosion].forEach(tmp => tmp.update(deltaTime, this.gameOver));
        }

        draw(ctx, collisionCTX){
            drawScore(ctx, this.score);
            [...this.bird, ...this.dragons,...this.explosion].forEach(tmp => tmp.draw(ctx));
            this.fireBall.forEach(tmp => tmp.draw(ctx, collisionCTX));
            this.floor.draw(ctx);
            this.player.draw(ctx,collisionCTX);
            this.bullets.forEach(tmp => tmp.draw(ctx, collisionCTX));
        }
    }

    

    // const backgroundMusic = document.getElementById("bgMusic");
    // backgroundMusic.volume = 0.5;
    // backgroundMusic.play().catch(err => console.log("Autoplay blocked:", err));



    const game = new Game(canvas.width, canvas.height);

    function animate(timestamp){
        
        if (game.isPaused) return; // stop updating while paused
        ctx.clearRect(0,0,canvas.width,canvas.height);
        collisionCTX.clearRect(0,0,canvas.width,canvas.height);
        game.update(timestamp)    ;
        game.draw(ctx, collisionCTX);
        if(!game.gameOver) requestAnimationFrame(animate);  
        else drawgameOver(ctx, game.score, canvas.width, canvas.height);

    }

    animate(0);
});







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

