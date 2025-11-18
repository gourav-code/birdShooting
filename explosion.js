export class Explosion{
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