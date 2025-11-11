export class Floor {
    constructor(floorHeight){
        this.floorSpeed = 0;
        this.floorImg = new Image();
        this.floorImg.src = 'asset/layer-5.png';
        this.x = 0;
        this.y = 0;
        this.width = 1667;
        this.height = 550;
        

    }
    update(){
        if(this.x < -this.width) this.x = 0;
        else this.x -= this.floorSpeed;
    }
    draw(context){
        context.drawImage(this.floorImg,this.x, this.y, this.width, this.height);
        // context.drawImage(this.image,this.x+this.width-this.floorSpeed, this.y, this.width, this.height);
    }

}