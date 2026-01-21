const counterDisplay = document.getElementById('counter');
const plusBtn = document.getElementById('plusBtn');
const minusBtn = document.getElementById('minusBtn');
const addBtn = document.getElementById('addBtn');
const total = document.getElementById('total');
let count = 0; 
const toggleBtn = document.getElementById('theme-toggle-btn');
const body = document.body;

console.log(plusBtn);

 function updateDisplay() {
  counterDisplay.textContent = count;
  if (count == 0) {
    counterDisplay.classList.remove('green');
    counterDisplay.classList.add('red');
  } else {
    counterDisplay.classList.remove('red');
    counterDisplay.classList.add('green');
  }
}

plusBtn.addEventListener('click', function() {
  count++;
  updateDisplay();
});
// plusBtn.addEventListener('click', function() {
//   total++;
//   updateDisplay();
// });


// minusBtn.addEventListener('click', function() {
//   count--;
//   updateDisplay();
// });

minusBtn.addEventListener('click', function() {
   if (count > 0) {
    count--;
  }
    updateDisplay();
});
addBtn.addEventListener('click', function() {
  count = 0;
  updateDisplay();

});

updateDisplay();


toggleBtn.addEventListener('click', () => {
  body.classList.toggle('dark-mode');

});