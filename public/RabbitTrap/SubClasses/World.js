import { Collider } from "./Collider.js";

export class World{
    constructor(){
      this.height   = this.tile_set.tile_size * this.rows;
      this.width    = this.tile_set.tile_size * this.columns;
    }
    friction = 0.8;
    frictionAir = 0.9;
    gravity = 1.1
    
    collider = new Collider();
    tile_set = new TileSet(16, 8); // (size of the tile, number of columns) -in image file
    
    columns   = 12; // map
    rows      = 9; // map
    
    id = "00";
    
    collideObject(object) {
    var bottom, left, right, top, value;

    top    = Math.floor(object.getTop()    / this.tile_set.tile_size);
    left   = Math.floor(object.getLeft()   / this.tile_set.tile_size);
    value  = this.collision_map[top * this.columns + left];
    this.collider.collide(value, object, left * this.tile_set.tile_size, top * this.tile_set.tile_size, this.tile_set.tile_size);

    top    = Math.floor(object.getTop()    / this.tile_set.tile_size);
    right  = Math.floor(object.getRight()  / this.tile_set.tile_size);
    value  = this.collision_map[top * this.columns + right];
    this.collider.collide(value, object, right * this.tile_set.tile_size, top * this.tile_set.tile_size, this.tile_set.tile_size);

    bottom = Math.floor(object.getBottom() / this.tile_set.tile_size);
    left   = Math.floor(object.getLeft()   / this.tile_set.tile_size);
    value  = this.collision_map[bottom * this.columns + left];
    this.collider.collide(value, object, left * this.tile_set.tile_size, bottom * this.tile_set.tile_size, this.tile_set.tile_size);


    bottom = Math.floor(object.getBottom() / this.tile_set.tile_size);
    right  = Math.floor(object.getRight()  / this.tile_set.tile_size);
    value  = this.collision_map[bottom * this.columns + right];
    this.collider.collide(value, object, right * this.tile_set.tile_size, bottom * this.tile_set.tile_size, this.tile_set.tile_size);
    }
};

    class TileSet {
      constructor(tile_size, columns) {
        this.tile_size = tile_size;
        this.columns = columns;
        this.f = Frame;
    
        this.frames = [
          new this.f(115, 96, 13, 16, -1, -2), // idle-left
          new this.f(50, 96, 13, 16, -1, -2), // jump-left
          new this.f(102, 96, 13, 16, -1, -2), new this.f(89, 96, 13, 16, -1, -2), new this.f(76, 96, 13, 16, -1, -2), new this.f(63, 96, 13, 16, -1, -2), // walk-left
          new this.f(0, 112, 13, 16, 1, -2), // idle-right
          new this.f(65, 112, 13, 16, 1, -2), // jump-right
          new this.f(13, 112, 13, 16, 1, -2), new this.f(26, 112, 13, 16, 1, -2), new this.f(39, 112, 13, 16, 1, -2), new this.f(52, 112, 13, 16, 1, -2), // walk-right
        
          new this.f(80, 112, 16, 16, 1, 0), // carrot right
          new this.f(96, 112, 16, 16, 1, 0) // carrot left
        ];
      }
    }
    
    class Frame{
      constructor(x, y, width, height, offset_x, offset_y) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.offset_x = offset_x;
        this.offset_y = offset_y;
      }
    }
    
    