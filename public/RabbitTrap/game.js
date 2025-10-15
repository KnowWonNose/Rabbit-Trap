import { Player } from "./SubClasses/Player.js";
import { Door } from "./SubClasses/Door.js";
import { Carrot } from "./SubClasses/Carrot.js";
import { World } from "./SubClasses/World.js";

export class Game{
  player = new Player(50, 35, 12, 12);
  world = new World();
  carrots = new Array()

  update() { 
    this.player.updatePosition(this.world.gravity, this.world.friction, this.world.frictionAir);
    this.world.collideObject(this.player, this.world);
    this.doorscollision();
    this.carrrotscollision();
    this.player.updateAnimation();
  }

  doorscollision(){
    for(let i = 0; i < this.doors.length; i++){ 
      let door = this.doors[i]
      if (door.collideObject(this.player)){
        this.world.id = door.id; //change zone.id
        break;
      }
    }
  }

  carrrotscollision(){
    for(let i = 0; i < this.carrots.length; i++){  
      let carrot = this.carrots[i]
      carrot.updatePosition();
      carrot.collideObject(this.player);
      carrot.updateAnimation()
    }
  }

  setup(zone){
    this.world.map              = zone.graphical_map;
    this.world.collision_map    = zone.collision_map;
    this.world.columns          = zone.columns;
    this.world.rows             = zone.rows;
    this.world.id               = zone.id;
    this.zone                   = zone;
    this.carrots                = Array();
    this.doors                  = Array();

    for (let i = 0;  i < zone.carrots.length ; i++){
      let carrot = zone.carrots[i];
      if (!this.player.carrotTags.includes(carrot[2])){
        this.carrots[i] = new Carrot(carrot[0] * this.world.tile_set.tile_size + 2, carrot[1] * 16 - 2, carrot[2]);
      } else{
        this.carrots[i] = new Carrot(-16, -16, carrot[2]);
      }
    }

    for (let i = 0;  i < zone.doors.length ; i++){
      let door = zone.doors[i];
      this.doors[i] = new Door(door);
    }
  }
}
