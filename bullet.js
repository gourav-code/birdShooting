
export class Bullet {
    constructor(xPlayer, yPlayer){
        this.mx = 210;
        this.my = 105;
        this.width = 16;
        this.height = 19;
        this.marked = false;
        this.xspeed = 5;
        this.x = xPlayer + this.mx;
        this.y = yPlayer + this.my;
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

    draw(context, collisionCTX){
        // collisionCTX.fillStyle = this.colorText;
        // collisionCTX.fillRect(this.x, this.y+2, this.width-5, this.height-2);
        context.drawImage(this.bulletImage, this.x, this.y, this.width, this.height);
    }
}