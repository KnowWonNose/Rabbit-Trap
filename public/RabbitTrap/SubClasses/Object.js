export class Object{
  constructor(x=10, y= 10, width=10, height=10, velocityX_max = 20, velocityY_max = 20){
    this.height = height;
    this.width  = width;

    this.x      = x;
    this.y      = y;
    this.x_old  = this.x;
    this.y_old  = this.y;

    this.velocityX_max = velocityX_max;
    this.velocityY_max = velocityY_max;

    this.jumping    = false;
  }

  getBottom()     { return this.y + this.height;  }
  getCenterX()    { return this.x + this.width * 0.5; }
  getCenterY()    { return this.y + this.height * 0.5;}
  getLeft()       { return this.x;                    }
  getRight()      { return this.x + this.width;       }
  getTop()        { return this.y;                    }
  setBottom(y)    { this.y = y - this.height;         }
  setCenterX(x)   { this.x = x - this.width * 0.5;    }
  setCenterY(y)   { this.y = y - this.height * 0.5;   }
  setLeft(x)      { this.x = x;                       }
  setRight(x)     { this.x = x - this.width;          }
  setTop(y)       { this.y = y;                       }

  getOldBottom()  { return this.y_old + this.height;      }
  getOldCenterX() { return this.x_old + this.width * 0.5; }
  getOldCenterY() { return this.y_old + this.height * 0.5;}
  getOldLeft()    { return this.x_old;                    }
  getOldRight()   { return this.x_old + this.width;       }
  getOldTop()     { return this.y_old                     }
  setOldBottom(y) { this.y_old = y - this.height;         }
  setOldCenterX(x){ this.x_old = x - this.width * 0.5;    }
  setOldCenterY(y){ this.y_old = y + this.height * 0.5;   }
  setOldLeft(x)   { this.x_old = x;                       }
  setOldRight(x)  { this.x_old = x - this.width;          }
  setOldTop(y)    { this.y_old = y;                       }
}