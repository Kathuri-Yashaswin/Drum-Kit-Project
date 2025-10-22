// Find the total number of drum buttons on the page
var numberOfDrumButtons = document.querySelectorAll(".drum").length;

// Loop through all drum buttons to add event listeners
for (var i = 0; i < numberOfDrumButtons; i++) {

  // Add a 'click' event listener to each drum button
  document.querySelectorAll(".drum")[i].addEventListener("click", function() {

    // 'this' refers to the button that was clicked
    var buttonInnerHTML = this.innerHTML; // Gets the letter inside the button (e.g., 'w')

    // Play the corresponding drum sound
    makeSound(buttonInnerHTML);

    // Add visual animation when button is pressed
    buttonAnimation(buttonInnerHTML);
  });
}

// Also detect keypress events from the keyboard
document.addEventListener("keypress", function(event) {

  // event.key gives the key that was pressed (e.g., 'a', 's', etc.)
  makeSound(event.key);

  // Trigger the button animation for the corresponding key
  buttonAnimation(event.key);
});

// Function that plays sound based on which key/button is pressed
function makeSound(key) {
  switch (key) {
    case "w":
      var tom1 = new Audio("sounds/tom-1.mp3");
      tom1.play();
      break;

    case "a":
      var tom2 = new Audio("sounds/tom-2.mp3");
      tom2.play();
      break;

    case "s":
      var tom3 = new Audio('sounds/tom-3.mp3');
      tom3.play();
      break;

    case "d":
      var tom4 = new Audio('sounds/tom-4.mp3');
      tom4.play();
      break;

    case "j":
      var snare = new Audio('sounds/snare.mp3');
      snare.play();
      break;

    case "k":
      var crash = new Audio('sounds/crash.mp3');
      crash.play();
      break;

    case "l":
      var kick = new Audio('sounds/kick-bass.mp3');
      kick.play();
      break;

    // Default case handles unexpected keys
    default:
      console.log(key);
  }
}

// Function that briefly adds an animation effect to pressed buttons
function buttonAnimation(currentKey) {

  // Selects the button that matches the pressed key
  var activeButton = document.querySelector("." + currentKey);

  // Adds the 'pressed' class (CSS styles it)
  activeButton.classList.add("pressed");

  // Removes the 'pressed' class after 100 milliseconds to create a short animation
  setTimeout(function() {
    activeButton.classList.remove("pressed");
  }, 100);
}

