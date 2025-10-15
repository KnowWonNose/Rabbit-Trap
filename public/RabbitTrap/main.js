import { Timer } from './Timer.js';
import { Controller } from './controller.js';
import { Display } from './display.js';
import { Engine } from './engine.js';
import { Game } from './game.js';

const timer = new Timer(); // Instantiate the Timer class
let start = true;

window.startStopwatch = function() {
  if (start){
    timer.startStopwatch();
    start = false;
  }
};

window.stopStopwatch = function() {
    timer.stopStopwatch();
};

window.resetStopwatch = function() {
    timer.resetStopwatch();
    location.reload();

};


window.addEventListener("load", async function(event) {
  "use strict";

  ///////////////////
    //// CLASSES ////
  ///////////////////
  
  class AssetsManager {
    tile_set_image = undefined;
    loadTileSetImage(url, callback) {
      this.tile_set_image = new Image();
      this.tile_set_image.addEventListener("load", function(event) {
        callback();
      }, { once : true});
      this.tile_set_image.src = url;
    }
  };

      ////////////////////////
    //// json functions ////
  ////////////////////////

async function fetchJsonFile(file) {
  try {
    const response = await fetch(file); // Waits until the fetch is complete
    const data = await response.json();
    return data                           // Returns the parsed JSON data
  } 
  catch (error) {
    console.error('Error fetching the JSON file:', error);
  }
}

async function getZone(file) {
  const data =  await fetchJsonFile(file);               
  return data ;
}

      ///////////////////
    //// FUNCTIONS ////
  ///////////////////
  /////////////////////////////////////////



  //////////////////////////////////////////

  function pause(event){
    if (event.keyCode == 27){
      if (engine.pause == true){
        engine.stop();
        return;
      }
      engine.start();
    }
  }

  function resize() {
    display.resize(document.documentElement.clientWidth /*- 32*/, document.documentElement.clientHeight /*- 32*/, game.world.height / game.world.width);
    display.render();
  };

  function render(){
    display.updateCarrotNumber(game.player.carrotTags.length);
    display.drawMap(assets_manager.tile_set_image, game.world.tile_set.columns, 
                    game.world.map, game.world.columns,  game.world.tile_set.tile_size);
    
    for (let i = 0; i < zone.carrots.length; i++){
      let carrot = zone.carrots[i];

      if (!game.player.carrotTags.includes(carrot[2])){
        let carrot = game.carrots[i];
        let frame = game.world.tile_set.frames[carrot.animator.frame_value];

        display.drawObject(assets_manager.tile_set_image, frame.x, frame.y,
                      carrot.x + Math.floor(carrot.width * 0.5 - frame.width * 0.5)
                    + frame.offset_x, carrot.y + frame.offset_y, frame.width, frame.height);
      }
    }

    let frame = game.world.tile_set.frames[game.player.animator.frame_value];
    
    display.drawObject(assets_manager.tile_set_image, frame.x, frame.y,
                  game.player.x + Math.floor(game.player.width * 0.5 - frame.width * 0.5)
                  + frame.offset_x, game.player.y + frame.offset_y, frame.width, frame.height);

    display.render();
  }

  async function update() {
    if (game.player.carrotTags.length >= 20){
      stopStopwatch()
      console.log(game.player.carrotTags.length)
    }
    if (controller.left.active)  { game.player.moveLeft(); }
    if (controller.right.active) { game.player.moveRight(); }
    if (controller.up.active)    { game.player.jump(); controller.up.active = false; }
    game.update();

    if (game.world.id != zone.id){
      engine.stop();
      zone = await getZone("Zones/zone" + game.world.id.toString() + ".json");
      game.setup(zone);
      engine.start();
    };
  }

      /////////////////
    //// OBJECTS ////
  /////////////////
  
  var assets_manager = new AssetsManager();
  var controller     = new Controller();
  var display        = new Display(document.querySelector("canvas"));
  var game           = new Game();
  var engine         = new Engine(1000/30, update, render); // 1000/30 = 30 frames per second
  const timer        = new Timer();

  var zone = await getZone("Zones/zone" + game.world.id.toString() + ".json");// beginning zone

      ////////////////////
    //// INITIALIZE ////
  ////////////////////

  display.buffer.canvas.height = game.world.height;
  display.buffer.canvas.width = game.world.width;
  display.buffer.imageSmoothingEnabled = false;

  var zone = await getZone("Zones/zone" + game.world.id.toString() + ".json");// beginning zone

  assets_manager.loadTileSetImage("rabbit-trap.png", () => {
    resize();
    game.setup(zone)
    engine.start();
  });

  window.addEventListener("resize",  resize);
  window.addEventListener("keydown", (event) => controller.keyDownUp(event));
  window.addEventListener("keyup",   (event) => controller.keyDownUp(event));
  window.addEventListener("keydown", pause)
});

window.addEventListener("keydown", startStopwatch)

