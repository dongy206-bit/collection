var things = document.querySelectorAll(".drag");
var holding = null;
var offsetX = 0;
var offsetY = 0;
var moved = false;
var layer = 10;

function setUpThing(thing) {
  thing.addEventListener("mousedown", function (event) {
    event.preventDefault();
    holding = thing;
    offsetX = event.clientX - thing.offsetLeft;
    offsetY = event.clientY - thing.offsetTop;
    moved = false;
    layer = layer + 1;
    thing.style.zIndex = layer;
    thing.style.cursor = "grabbing";
  });

  thing.addEventListener("click", function (event) {
    if (moved) {
      event.preventDefault();
    }
  });
}

for (var i = 0; i < things.length; i++) {
  setUpThing(things[i]);
}

document.addEventListener("mousemove", function (event) {
  if (holding) {
    moved = true;
    holding.style.left = event.clientX - offsetX + "px";
    holding.style.top = event.clientY - offsetY + "px";
  }
});

document.addEventListener("mouseup", function () {
  if (holding) {
    holding.style.cursor = "grab";
    holding = null;
  }
});
