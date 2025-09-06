// alert('hello')
// myname = 'michael';
// console.log(myname)


function checkEligibility() {
  const age = document.getElementById('age').value;
  const result = document.getElementById('result');

  if (age === "") {
    result.textContent = "Please enter your age.";
    result.style.color = "red";
    return;
  }

  if (isNaN(age)) {
    result.textContent = "Invalid age entered.";
    result.style.color = "red";
    return;
  }

  if (age >= 18) {
    result.textContent = "You are eligible to vote!";
    result.style.color = "green";
  } else {
    result.textContent = "You are not eligible to vote.";
    result.style.color = "orange";
  }
}


