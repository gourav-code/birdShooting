import { Bullet } from "./bullet.js";
import { collisionDetection } from "./util.js";
export class Player {
    constructor(game){
        this.game = game;
        this.mx = 210;
        this.my = 105;
        this.spriteWidth = 186;
        this.spriteHeight = 186;
        this.xSpeed = 0;
        this.ySpeed = 0;
        this.maxYSpeed = 5;
        this.maxXSpeed = 5;
        this.acceleration = 0.2;
        this.interval = 4;
        this.floorHeight = this.game.floorHeight;
        this.imagePlayer = new Image();
        this.imagePlayer.src = "./asset/Fokker_default.png";
        this.blastPlayer1 = new Image();
        this.blastPlayer1.src = "./asset/Fokker_death_1.png";
        this.blastPlayer2 = new Image();
        this.blastPlayer2.src = "./asset/Fokker_death_2.png";
        this.blastPlayer3 = new Image();
        this.blastPlayer3.src = "./asset/Fokker_death_3.png";
        this.blastPlayer4 = new Image();
        this.blastPlayer4.src = "./asset/Fokker_death_4.png";
        this.bulletInterval = 3;
        this.x = 0;
        this.y = 0;
        this.hitx = this.x+10;
        this.hity = this.y+50;
        this.hitwidth = this.spriteWidth-20;
        this.hitheight = this.spriteHeight-90;
        this.blastInterval = 800;
        this.blastAnimation = [this.blastPlayer1, this.blastPlayer2, this.blastPlayer3, this.blastPlayer4];  
    }
    update(motion, direction){
        if(direction === 'left' && motion){
            this.xSpeed -= this.acceleration;
        }
        if(direction === 'right' && motion){
            this.xSpeed = this.xSpeed  + this.maxXSpeed <= this.maxXSpeed ? this.xSpeed  + this.maxXSpeed : this.maxXSpeed ;
        }
        if(direction === 'up' && motion){
            this.ySpeed -= this.acceleration;
        }
        if(direction === 'down' && motion){
            this.ySpeed = this.ySpeed  + this.maxYSpeed <= this.maxYSpeed ? this.ySpeed  + this.maxYSpeed : this.maxYSpeed ;
        }
        
        this.x += this.xSpeed;
        if(this.x < 0) {
            this.x = 0;
            this.xSpeed = 0;
        }
        else if(this.x >= window.innerWidth - this.spriteWidth) {
            this.x = window.innerWidth - this.spriteWidth;
            this.xSpeed = 0;
        }
        this.y += this.ySpeed;
        if(this.y < 0) this.y = 0 ;
        else if(this.y >= window.innerHeight - this.floorHeight - this.spriteHeight){
            this.y = window.innerHeight - this.floorHeight - this.spriteHeight;
            this.ySpeed = 0;
        }
        this.hitx = this.x+10;
        this.hity = this.y+50;
            
    }

    collision(){
        for (const tmpBird of this.game.bird){
            if(collisionDetection(tmpBird, this)){
                tmpBird.marked = true;
                this.game.gameOver = true;
                break;
            }
        }
        for (const tmpDragon of this.game.dragons){
            if(collisionDetection(tmpDragon, this)){
                tmpDragon.marked = true;
                this.game.gameOver = true;
                break;
            }
        }
        for(const tmpFireBall of this.game.fireBall){
            if(collisionDetection(tmpFireBall, this)){
                tmpFireBall.marked = true;
                this.game.gameOver = true;
                break;
            }
        }
    }

    shoot(){
        return new Bullet(this.game);
    }

    blast(context, index){
        if (index >= this.blastAnimation.length) return;
        context.drawImage(this.blastAnimation[index], this.x, this.y, this.spriteWidth, this.spriteHeight);
        setTimeout(() => this.blast(context, ++index), this.blastInterval);
    }
    draw(context, collisionCTX){
        
        if(this.game.gameOver) {
            let index = 0;
            this.blast(context, index);
            return;
        }
        // collisionCTX.strokeStyle = "red";
        // collisionCTX.lineWidth = 2;
        // collisionCTX.strokeRect(this.x+10, this.y + 50, this.spriteWidth-20, this.spriteHeight-90);
        context.drawImage(this.imagePlayer, this.x, this.y, this.spriteWidth, this.spriteHeight);
    }
}