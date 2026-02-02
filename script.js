// BAD UI WORKOUT TRACKER
let addExerciseBtn = document.getElementById("add-exercise");
let exerciseList = document.getElementById("exercise-list");

addExerciseBtn.addEventListener("click", addExercise);
let currentLast = 1;
function addExercise() {
  exerciseList.innerHTML += `<select name="exercise" id='exercise ${currentLast}'>
  <option>exercise ${currentLast}</option>
  <option>1 Push Up</option>
  <option>1 Sit Up</option>
  <option>1 Squat</option>
  </select>`;

  let currentSelect = document.getElementById(`exercise ${currentLast}`);
  for (let i = 2; i < 16; i++) {
    currentSelect.innerHTML += `<option>${i} Push Ups</option>`;
    currentSelect.innerHTML += `<option>${i} Sit Ups</option>`;
    currentSelect.innerHTML += `<option>${i} Squats</option>`;
  }

  currentLast++;
}

let breakingGlass = document.getElementById("breaking-glass");
document.addEventListener("click", soundEffect);
function soundEffect() {
  breakingGlass.currentTime = 0.2;
  breakingGlass.play();
}

let clearBtn = document.getElementById("clear");
clearBtn.addEventListener("click", clear);
function clear() {
  window.location.reload();
}
