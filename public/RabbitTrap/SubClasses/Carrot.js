import { Object } from "./Object.js"
import { Animator  } from "./Animator.js"

export class Carrot extends Object {
    constructor(x, y, tag){
        super();
        this.base_x = x;
        this.base_y = y;
        this.animator.frame_index = Math.floor(Math.random() * 2);
        this.tag = tag;
    }
    x = this.base_x;
    y = this.base_y;
    
    position_x = Math.random() * Math.PI * 2;
    position_y = this.position_x * 2;

    width = 11;
    height = 15;

    frame_sets = {
        "idle-carrot" : [12, 13]
    };

    animator = new Animator(this.frame_sets["idle-carrot"], 16, "loop");

    updatePosition(){
        this.position_x += 0.1;
        this.position_y += 0.2;

        this.x = this.base_x + Math.cos(this.position_x) * 2;
        this.y = this.base_y + Math.sin(this.position_y);
    }

    updateAnimation() {
        this.animator.animate();
    }
    
    collideObject(object){
    if (object.getLeft() > this.getRight() || object.getRight() < this.getLeft() || 
        object.getTop() > this.getBottom() || object.getBottom() < this.getTop()) { return false }
    this.base_x = -16;
    this.base_y = -16;
    
    object.carrotTags.push(this.tag);//adds carrot to player.carrotTags
    }
}
    
    
