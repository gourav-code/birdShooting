export class Fireball{
    constructor(x,y,size){
        this.image = new Image();
        this.image.src = './asset/fireball.png';
        this.marked = false;
        this.hitx = x;
        this.hity = y+20;
        this.spriteWidth = 64;
        this.spriteHeight = 64;
        this.hitwidth = this.spriteWidth-7;
        this.hitheight = this.spriteHeight-42;
        this.frame = 1;
        this.maxFrame = 8;
        this.marked = false;
        this.sizeModifier = size;
        this.x = x;
        this.y = y;
        this.speed = 2;
        this.frameInterval = 150;
        this.time = 0;
        this.color = [Math.floor(Math.random()*255),Math.floor(Math.random()*255),Math.floor(Math.random()*255)];
        this.colorText = 'rgb(' + this.color[0] + ','+ this.color[1] + ','+ this.color[2] + ')';
    }
    update(deltaTime){
        this.x -= this.speed;
        this.hitx -= this.speed;
        
        if(this.time >= this.frameInterval ){
            this.frame >= this.maxFrame ? this.frame++ : this.frame = 1;
            this.time = 0;
        } else {
            this.time += deltaTime;
        }
        if(this.x < -this.spriteWidth) this.marked = true;
    }

    draw(context, collisionCTX){
        // collisionCTX.fillStyle = this.colorText;
        // collisionCTX.fillRect(this.hitx,this.hity,this.hitwidth,this.hitheight);
        context.drawImage(this.image, this.frame*this.spriteWidth, 0, this.spriteWidth, this.spriteHeight, this.x, this.y, this.spriteWidth, this.spriteHeight);
    }
}