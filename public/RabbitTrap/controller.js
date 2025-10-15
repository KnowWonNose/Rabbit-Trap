class ButtonInput {
  constructor() {
    this.active = this.down = false;
  }
  
  getInput(down) {
    if (this.down !== down){
      this.active = down; 
    }
    this.down = down;
  }
}

export class Controller {
  constructor() {
    this.left  = new ButtonInput();
    this.right = new ButtonInput();
    this.up    = new ButtonInput();
  }

  keyDownUp(event) {
    const type = event.type;
    const keyCode = event.keyCode;
    const down = (type === "keydown") ? true : false;

    switch(keyCode) {
      case 65: this.left.getInput(down);  break;
      case 32: this.up.getInput(down);    break;
      case 68: this.right.getInput(down); break;
    };
  };
};