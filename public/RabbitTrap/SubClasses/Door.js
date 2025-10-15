export class Door{
    constructor(door){
      this.x = door.x;
      this.y = door.y;

      this.width = door.width;
      this.height = door.height;

      this.destination_x = door.destination_x;
      this.destination_y = door.destination_y;

      this.upsidedown = door.upsidedown;
      this.id = door.destination_zone;
    }
    
  collideObject(object){
    if (object.getCenterX() < this.x || object.getCenterX() > this.x + this.width|| 
        object.getCenterY() < this.y || object.getCenterY() > this.y + this.height){
      return false;
    }
    if (this.destination_x >= 0){//update player.x to new world
      object.setCenterX(this.destination_x);
      if (this.destination_x % 16 != 0 || this.destination_x == this.x){ // checking if i am using a door as a barrier
        object.velocity_x = 0;
      }
    }
    if(this.destination_y >= 0){//update player.y to new world
      object.setCenterY(this.destination_y);
      if (this.upsidedown){ //bouncing door
        object.bounce = (Math.abs(object.bounce) >= 4.2) ? -4.2 : object.bounce += -.3, console.log("lol"); //maxxing the bounce so i dont tunnel
        object.velocity_y *= object.bounce;
      }
    }
    return true;
  }
  }
