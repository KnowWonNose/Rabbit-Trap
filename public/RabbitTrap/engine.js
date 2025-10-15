export class Engine{
  constructor(time_step, update, render) {
    this.time_step = time_step;// 1000/30 = 30 frames per second
    this.update = update;// The update function
    this.render = render;// The render function
  }

  pause = true;
  accumulated_time        = 0;// Amount of time that's accumulated since the last update.
  animation_frame_request = undefined// reference to the AFR
  time                    = undefined// The most recent timestamp of loop execution.
  updated = false;// Whether or not the update function has been called since the last cycle.
  
  run(time_stamp) {// This is one cycle of the game loop
    if(this.pause){
      this.animation_frame_request = window.requestAnimationFrame(this.handleRun);
    }
    this.accumulated_time += time_stamp - this.time;
    this.time = time_stamp;

    if (this.accumulated_time >= this.time_step * 3) {
      this.accumulated_time = this.time_step;
    }

    while(this.accumulated_time >= this.time_step) {
      this.accumulated_time -= this.time_step;
      this.update(time_stamp);
      this.updated = true;
    }

    if (this.updated) {
      this.updated = false;
      this.render(time_stamp);
    }
  };
  
  handleRun = (time_step) => { this.run(time_step); };

  start() {
    this.pause = true;
    this.accumulated_time = this.time_step;
    this.time = window.performance.now();
    this.animation_frame_request = window.requestAnimationFrame(this.handleRun);
  }
  
  stop() { 
    window.cancelAnimationFrame(this.animation_frame_request);
    this.pause = false;
  }
};
  
