import { collisionDetection } from "./util.js";
import { Explosion } from "./explosion.js";
export class Bullet {
    constructor(game){
        this.game = game;
        this.mx = 210;
        this.my = 105;
        this.width = 16;
        this.height = 19;
        this.marked = false;
        this.xspeed = 5;
        this.x = this.game.player.x + this.mx;
        this.y = this.game.player.y + this.my;
        this.hitx = this.x;
        this.hity = this.y+2;
        this.hitwidth = this.width-5;
        this.hitheight = this.height-2;
        this.bulletImage = new Image();
        this.bulletImage.src = './asset/Bullet_1.png';
        this.color = [Math.floor(Math.random()*255),Math.floor(Math.random()*255),Math.floor(Math.random()*255)];
        this.colorText = 'rgb(' + this.color[0] + ','+ this.color[1] + ','+ this.color[2] + ')';
    }
    update(){
        this.x += this.xspeed;
        this.hitx = this.x;
        this.hity = this.y+2;
        if (this.x > window.innerWidth) this.marked = true;
    }
    hit(){
        for (const tmpBird of this.game.bird){
            if(collisionDetection(tmpBird, this)){
                tmpBird.marked = true;
                this.marked = true;
                this.game.score += tmpBird.points;
                this.game.explosion.push(new Explosion(tmpBird.x, tmpBird.y, tmpBird.width));
                return;
            }
        }
        for( const tmpDragon of this.game.dragons){
            if(collisionDetection(tmpDragon, this)){
                tmpDragon.marked =true;
                this.marked = true;
                this.game.score += tmpDragon.points;
                this.game.explosion.push(new Explosion(tmpDragon.x, tmpDragon.y, tmpDragon.width));
                return;
            }
        }
    }

    draw(context, collisionCTX){
        // collisionCTX.fillStyle = this.colorText;
        // collisionCTX.fillRect(this.x, this.y+2, this.width-5, this.height-2);
        context.drawImage(this.bulletImage, this.x, this.y, this.width, this.height);
    }
}