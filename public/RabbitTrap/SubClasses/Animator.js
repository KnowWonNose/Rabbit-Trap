
export class Animator{
    constructor(frame_set,  delay, mode="pause"){
      this.delay       = (delay >= 1) ? delay : 1;
      this.frame_set   = frame_set;
      this.frame_value = this.frame_set[0];
      this.mode = mode;
    }
    count       = 0;
    frame_index = 0;

    animate() {
      switch(this.mode) {
        case "pause":
            break;
        case "loop" :
          this.count ++;
          while(this.count > this.delay) {
            this.count -= this.delay;
            this.frame_index = (this.frame_index < this.frame_set.length - 1) ? this.frame_index + 1 : 0;
            this.frame_value = this.frame_set[this.frame_index];
        }
        break;
      }
    }
  
    changeFrameSet(frame_set, mode, delay = 10, frame_index = 0) {
        if (this.frame_set != frame_set){
            this.count       = 0;
            this.delay       = delay;
            this.frame_set   = frame_set;
            this.frame_index = frame_index;
            this.frame_value = frame_set[frame_index];
            this.mode        = mode;
        }
    };
}