export class Collider{
  
    collide(value, object, tile_x, tile_y, tile_size) {
  
      switch(value) {
        /* value = 1-15
             1.        2.        4.          8.
            0001:top 0010:right 0100:bottom 1000:left
        */
        case  1: this.collidePlatformTop      (object, tile_y            ); break;
        case  2: this.collidePlatformRight    (object, tile_x + tile_size); break;
        case  3: if (this.collidePlatformTop  (object, tile_y            )) return;
                 this.collidePlatformRight    (object, tile_x + tile_size); break;
        case  4: this.collidePlatformBottom   (object, tile_y + tile_size); break;
        case  5: if (this.collidePlatformTop  (object, tile_y            )) return;
                 this.collidePlatformBottom   (object, tile_y + tile_size); break;
        case  6: if (this.collidePlatformRight(object, tile_x + tile_size)) return;
                 this.collidePlatformBottom   (object, tile_y + tile_size); break;
        case  7: if (this.collidePlatformTop  (object, tile_y            )) return;
                 if (this.collidePlatformRight(object, tile_x + tile_size)) return;
                 this.collidePlatformBottom   (object, tile_y + tile_size); break;
        case  8: this.collidePlatformLeft     (object, tile_x            ); break;
        case  9: if (this.collidePlatformTop  (object, tile_y            )) return;
                 this.collidePlatformLeft     (object, tile_x            ); break;
        case 10: if (this.collidePlatformLeft (object, tile_x            )) return;
                 this.collidePlatformRight    (object, tile_x + tile_size); break;
        case 11: if (this.collidePlatformTop  (object, tile_y            )) return;
                 if (this.collidePlatformLeft (object, tile_x            )) return;
                 this.collidePlatformRight    (object, tile_x + tile_size); break;
        case 12: if (this.collidePlatformLeft (object, tile_x            )) return;
                 this.collidePlatformBottom   (object, tile_y + tile_size); break;
        case 13: if (this.collidePlatformTop  (object, tile_y            )) return;
                 if (this.collidePlatformLeft (object, tile_x            )) return;
                 this.collidePlatformBottom   (object, tile_y + tile_size); break;
        case 14: if (this.collidePlatformLeft (object, tile_x            )) return;
                 if (this.collidePlatformRight(object, tile_x + tile_size)) return;
                 this.collidePlatformBottom   (object, tile_y + tile_size); break;
        case 15: if (this.collidePlatformTop  (object, tile_y            )) return;
                 if (this.collidePlatformLeft (object, tile_x            )) return;
                 if (this.collidePlatformRight(object, tile_x + tile_size)) return;
                 this.collidePlatformBottom   (object, tile_y + tile_size); break;
      }
    }
  
    collidePlatformBottom(object, tile_bottom) {
      if (object.getTop() < tile_bottom && object.getOldTop() >= tile_bottom) {
        object.setTop(tile_bottom);// Move the top of the object to the bottom of the tile.
        object.velocity_y = 0;     // Stop moving in that direction.
        return true;               // Return true because there was a collision.
      }
      return false;
    }
  
    collidePlatformLeft(object, tile_left) {
      if (object.getRight() > tile_left && object.getOldRight() <= tile_left) {
        object.setRight(tile_left - 0.01);// -0.01 is to fix a small problem with rounding
        object.velocity_x = 0;
        return true;
      }
      return false;
    }
  
    collidePlatformRight(object, tile_right) {
      if (object.getLeft() < tile_right && object.getOldLeft() >= tile_right) {
        object.setLeft(tile_right);
        object.velocity_x = 0;
        return true;
      }
      return false;
    }
  
    collidePlatformTop(object, tile_top) {
      if (object.getBottom() > tile_top && object.getOldBottom() <= tile_top) {
        object.setBottom(tile_top - 0.01);
        object.velocity_y = 0;
        object.jumping    = false;
        return true;
      }
      return false;
    }
  };