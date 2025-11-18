export default class Input{
    constructor(game){
        this.game = game;
        this.direction = "right";
        this.motion = false;

        window.addEventListener('keydown', (e) => {
            if(e.key === ' '){
                this.game.isPaused = !this.game.isPaused;
            }
            if( e.key === 'p' ){
                // backgroundMusic.pause();
            }
            if( e.key === 'f'){
                this.game.fire = true;
            }

            if(e.key === "ArrowLeft"){ 
                this.direction = "left";
                this.motion = true;

            }
            if(e.key === "ArrowRight"){
                this.direction = 'right';
                this.motion = true;
            }
            if(e.key === "ArrowDown"){
                this.direction = 'down';
                this.motion = true;
            }
            if(e.key === "ArrowUp"){
                this.direction = 'up';
                this.motion = true;
            }
        });

        window.addEventListener('keyup', (e) => {
            if(e.key === 'f'){
                this.game.fire = false;
            }
            if(e.key === "ArrowLeft"){ 
                this.direction = 'right';
                this.motion = false;

            }
            else if(e.key === "ArrowRight"){
                this.direction = 'right';
                this.motion = false;
            }
            else if(e.key === "ArrowDown"){
                this.direction = 'right';
                this.motion = false;
            }
            else if(e.key === "ArrowUp"){
                this.direction = 'right';
                this.motion = false;
            }
        });
    }
}


