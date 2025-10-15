import { Object } from "./Object.js"
import { Animator } from "./Animator.js"

export class Player extends Object{
    jumping    = true;
    direction_x = 1;

    velocity_x = 0;
    velocity_y = 0;

    bounce = -1;
    carrotTags = [];
    
    frame_sets = {
      "idle-left" : [0],
      "jump-left" : [1],
      "move-left" : [2, 3, 4, 5],
      "idle-right": [6],
      "jump-right": [7],
      "move-right": [8, 9, 10, 11]
    };

    animator = new Animator(this.frame_sets["idle-right"], 1)
  
    jump() {
      if (!this.jumping) {
        this.jumping     = true;
        this.velocity_y -= 13; 
      }
    }
  
    moveLeft() {
      this.direction_x = -1;
      this.velocity_x -= 0.7; 
      }
  
    moveRight() {
      this.direction_x = 1;
      this.velocity_x += 0.7;
    };
  
    updateAnimation() {
      if (this.velocity_y < 0) {  
        if (this.direction_x < 0) this.animator.changeFrameSet(this.frame_sets["jump-left"], "pause");
        else this.animator.changeFrameSet(this.frame_sets["jump-right"], "pause");
      } 

      else if (this.direction_x < 0) {
        if (this.velocity_x < -0.1) this.animator.changeFrameSet(this.frame_sets["move-left"], "loop", 5);
        else this.animator.changeFrameSet(this.frame_sets["idle-left"], "pause");
      } 

      else if (this.direction_x > 0) {
        if (this.velocity_x > 0.1) this.animator.changeFrameSet(this.frame_sets["move-right"], "loop", 5);
        else this.animator.changeFrameSet(this.frame_sets["idle-right"], "pause");
      }

      this.animator.animate();
    }

    updatePosition(gravity, friction, frictionAir){
      if (this.y_old == this.y){
        this.bounce = -1
      }

      this.x_old = this.x;
      this.y_old = this.y;
      this.velocity_x *= friction; //this maxxes velocity_x to 2.799...

      if (Math.abs(this.velocity_x) < 0.01) {
        this.velocity_x = 0;
      }

      if (this.velocity_y > 6.5){
        this.velocity_y += 0.2
      }
      else{
        this.velocity_y += gravity
        this.velocity_y *= frictionAir;
      }

      if ((this.velocity_y) > this.velocityY_max){ //max y speed down
        this.velocity_y = this.velocityY_max * Math.sign(this.velocity_y)
        this.y += this.velocity_y; 
      }
      else if (-(this.velocity_y) > this.velocityY_max){ //max y speed up
          this.y += this.velocityY_max * Math.sign(this.velocity_y)
      }
      else{
        this.y += this.velocity_y; // normal y speed
      }

      this.x += this.velocity_x;
    }
  }

