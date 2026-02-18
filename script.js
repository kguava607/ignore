
function tickUp() {
  let counter = parseInt(document.getElementById("counter").innerText);
  counter = counter + 1;
  document.getElementById("counter").innerText = counter;
}

function tickDown() {
  let counter = parseInt(document.getElementById("counter").innerText);
  counter = counter - 1;
  document.getElementById("counter").innerText = counter;
}

function runForLoop() {
  let counter = parseInt(document.getElementById("counter").innerText);

  let result = "";

  for (let i = 0; i <= counter; i++) {
    result = result + i + " ";
  }

  document.getElementById("forLoopResult").innerText = result;
}


function showOddNumbers() {
  let counter = parseInt(document.getElementById("counter").innerText);

  let result = "";

  for (let i = 1; i <= counter; i++) {
    if (i % 2 == 1) {
      result = result + i + " ";
    }
  }

  document.getElementById("oddNumberResult").innerText = result;
}


function addMultiplesToArray() {
  let counter = parseInt(document.getElementById("counter").innerText);

  let arr = [];

  // counting down makes it reverse order automatically
  for (let i = counter; i >= 5; i--) {
    if (i % 5 == 0) {
      arr.push(i);
    }
  }

  console.log(arr);
}


function printCarObject() {
  let type = document.getElementById("carType").value;
  let mpg = document.getElementById("carMPG").value;
  let color = document.getElementById("carColor").value;

  let carObj = {
    cType: type,
    cMPG: mpg,
    cColor: color
  };

  console.log(carObj);
}

function loadCar(which) {
  let carObj;

  if (which == 1) {
    carObj = carObject1;
  } else if (which == 2) {
    carObj = carObject2;
  } else {
    carObj = carObject3;
  }

  document.getElementById("carType").value = carObj.cType;
  document.getElementById("carMPG").value = carObj.cMPG;
  document.getElementById("carColor").value = carObj.cColor;
}


function changeColor(which) {
  let p = document.getElementById("styleParagraph");

  if (which == 1) {
    p.style.color = "red";
  } else if (which == 2) {
    p.style.color = "green";
  } else {
    p.style.color = "blue";
  }
}
