console.log("Astro Weight Calculator connected.");
// Write your JavaScript code here! 
var planets = [ 
  ['Pluto', 0.06], 
  ['Neptune', 1.148], 
  ['Uranus', 0.917], 
  ['Saturn', 1.139], 
  ['Jupiter', 2.640], 
  ['Mars', 0.3895], 
  ['Moon', 0.1655], 
  ['Earth', 1], 
  ['Venus', 0.9032], 
  ['Mercury', 0.377], 
  ['Sun', 27.9] 
];

// 1. Populate the dropdown element with the data found in the planets array.
// We'll use: .forEach, document.createElement, document.getElementById, .appendChild

var planetSelect = document.getElementById("planets");

// Bonus: reverse order so Sun is first
var planetsForDropdown = planets.slice().reverse();

planetsForDropdown.forEach(function (planet) {
  var planetName = planet[0]; // e.g. "Mars"

  var option = document.createElement("option");
  option.value = planetName;       // internal value
  option.textContent = planetName; // what the user sees

  planetSelect.appendChild(option);
});

// 2. Write the code to return the correct weight 
function calculateWeight(weight, planetName) { 
  var multiplier;

  // Find the planet in the planets array
  for (var i = 0; i < planets.length; i++) {
    var name = planets[i][0];
    var gravity = planets[i][1];

    if (name === planetName) {
      multiplier = gravity;
      break;
    }
  }

  // Default to Earth's gravity if something went wrong
  if (multiplier === undefined) {
    multiplier = 1;
  }

  // Return the new weight
  return weight * multiplier;
} 

function handleClickEvent(e) {
  // 3. Get the item's name (what are we weighing?)
  var itemInput = document.getElementById("item-name");
  var itemNameRaw = itemInput ? itemInput.value.trim() : "";
  var itemName = itemNameRaw || "object";

  // 4. Get the user's weight from the input
  var userWeightInput = document.getElementById("user-weight");
  var userWeight = parseFloat(userWeightInput.value);

  // Basic validation
  if (isNaN(userWeight) || userWeight <= 0) {
    document.getElementById("output").textContent =
      "Please enter a valid number greater than 0 for the weight on Earth (lbs).";
    return;
  }

  // 5. Get the selected planet from the dropdown
  var planetSelect = document.getElementById("planets");
  var planetName = planetSelect.value;

  // 6. Calculate the new weight
  var result = calculateWeight(userWeight, planetName);

  // 7. Display the message (Earth lbs → destination lbs)
  var output = document.getElementById("output");
  output.textContent =
    "A " + itemName + " that weighs " + userWeight.toFixed(2) + " lbs on Earth " +
    "would weigh " + result.toFixed(2) + " lbs on " + planetName + ".";
} 

// 8. Hook up the button to the click handler
var calculateButton = document.getElementById("calculate-button");
calculateButton.onclick = handleClickEvent;
