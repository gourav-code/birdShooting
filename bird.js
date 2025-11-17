export class Bird {
    constructor(maxHeightForBird, floorHeight){
        this.spriteWidth = 271;
        this.spriteHeight = 194;
        this.sizeModifier = 0.2 + 0.6*Math.random();
        this.width = this.spriteWidth*this.sizeModifier;
        this.height = this.spriteHeight*this.sizeModifier;
        this.x = window.innerWidth;
        this.maxHeightForBird = maxHeightForBird;
        this.floorHeight = floorHeight;
        this.y = this.maxHeightForBird + (window.innerHeight - this.height - floorHeight)*Math.random();
        this.hitx = this.x;
        this.hity = this.y;
        this.hitwidth = this.width;
        this.hitheight = this.height-20;
        this.speedX = 1+1*Math.random();
        this.speedY = 1 + 5*Math.random() - 2.5;
        this.points = 1;
        this.marked = false;
        this.image = new Image();
        this.image.src = 'enemy_raven.png';
        this.frame = 0;
        this.lastFlap = 0;
        this.flapInterval = 100 + 50*this.sizeModifier;
        this.color = [Math.floor(Math.random()*255),Math.floor(Math.random()*255),Math.floor(Math.random()*255)];
        this.colorText = 'rgb(' + this.color[0] + ','+ this.color[1] + ','+ this.color[2] + ')';

    }
    update(deltaTime, gameOver){
        this.x -= this.speedX;
        this.y += this.speedY;
        this.hitx = this.x;
        this.hity = this.y;
        if(this.x < -this.width){
            this.marked = true;
            gameOver = true;
        }
        if(this.y < this.maxHeightForBird || this.y >= window.innerHeight-this.height - this.floorHeight){
            this.speedY = -this.speedY; 
        }
        if(this.lastFlap > this.flapInterval){
            this.frame > 4 ? this.frame = 0 : this.frame++;
            this.lastFlap = 0;
        }
        this.lastFlap += deltaTime;
    }
    draw(context){
        // collisionCTX.fillStyle = this.colorText;
        // collisionCTX.fillRect(this.x,this.y,this.width,this.height-20);
        context.drawImage(this.image, this.frame*this.spriteWidth, 0, this.spriteWidth, this.spriteHeight,
            this.x, this.y, this.width, this.height);
    }
}