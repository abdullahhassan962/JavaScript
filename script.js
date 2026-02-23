 function ageToDays() {
    const age = parseFloat(document.getElementById('age').value);
    const res = document.getElementById('ageResult');
    if (isNaN(age) || age < 0) { res.textContent = 'Please enter a valid age.'; return; }
    res.textContent = age + ' year(s) = ' + Math.round(age * 365.25) + ' days';
  }

  function hoursToSeconds() {
    const h = parseFloat(document.getElementById('hours').value);
    const res = document.getElementById('hoursResult');
    if (isNaN(h) || h < 0) { res.textContent = 'Please enter valid hours.'; return; }
    res.textContent = h + ' hour(s) = ' + (h * 3600) + ' seconds';
  }

function nextInArray() {
  const input = document.getElementById('arrayVal').value;
  const res = document.getElementById('arrayResult');
  
  const arr = input.split(',').map(n => parseFloat(n.trim()));
  
  if (arr.some(isNaN)) {
    res.textContent = 'please enter a valid number!';
    return;
  }
  
  const last = arr[arr.length - 1];
  res.textContent = 'Next number: ' + (last + 1);
}

  function nextFromInput() {
    const raw = document.getElementById('singleVal').value.trim();
    const num = Number(raw);
    const res = document.getElementById('singleResult');
    if (raw === '' || isNaN(num)) { res.textContent = 'Please enter a valid number.'; return; }
    if (Number.isInteger(num)) {
      res.textContent = 'Integer detected → Next: ' + (num + 1);
    } else {
      res.textContent = 'Float detected → Next (+0.1): ' + parseFloat((num + 0.1).toFixed(10));
    }
  }

 function capitalizeName() {
  const name = document.getElementById('nameInput').value.trim();
  const res = document.getElementById('nameResult');
  if (!name) { res.textContent = 'Please enter a name.'; return; } 
  const capitalized = name.split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
  res.textContent = capitalized;
}
  function calcBMI() {
    const w = parseFloat(document.getElementById('weight').value);
    const h = parseFloat(document.getElementById('height').value);
    const res = document.getElementById('bmiResult');
    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) { res.textContent = 'Enter valid weight and height.'; return; }
    const bmi = (w / (h * h)).toFixed(2);
    let cat = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal weight' : bmi < 30 ? 'Overweight' : 'Obese';
    res.textContent = 'BMI: ' + bmi + ' — ' + cat;
  }

  function generateAndPick() {
    const size = Math.floor(Math.random() * 6) + 4;
    const arr = Array.from({ length: size }, () => Math.floor(Math.random() * 100));
    const res = document.getElementById('arrayPickResult');
    res.textContent = 'Array: [' + arr + ']\nFirst: ' + arr[0] + '   Last: ' + arr[arr.length - 1];
  }
window.addEventListener('DOMContentLoaded', function () {

  function updateSum() {
    const v1 = document.getElementById('tb1').value;
    const v2 = document.getElementById('tb2').value;
    const tb3 = document.getElementById('tb3');
    if (v1 === '' && v2 === '') { tb3.value = ''; return; }
    if (v1 !== '' && v2 === '') { tb3.value = 'NaN'; return; }
    if (v1 === '' && v2 !== '') { tb3.value = 'NaN'; return; }
    tb3.value = Number(v1) + Number(v2);
  }
  document.getElementById('tb1').addEventListener('input', updateSum);
  document.getElementById('tb2').addEventListener('input', updateSum);
  window.updateSum = updateSum;

});