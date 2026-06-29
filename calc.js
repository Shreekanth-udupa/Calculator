let mode = document.querySelector(".mode");
let backcol = "light";
let body = document.querySelector("body");
let boxes = document.querySelectorAll(".box");
let input = document.querySelector(".input");
let opt = document.querySelectorAll(".opt");
let equal = document.querySelector(".equal");
let clear = document.querySelector(".clear");
let del = document.querySelector(".del");
let sqr = document.querySelector(".sqr");

currentoper = "";
let istypinyvalue1 = true;
let value1 = "";
let value2 = "";

mode.addEventListener("click", () => {
  if (backcol === "light") {
    body.style.backgroundColor = "black";
    body.style.color = "white";
    mode.innerText = "DARK MODE ON";
    backcol = "black";
  } else {
    body.style.backgroundColor = "white";
    body.style.color = "black";
    mode.innerText = "DARK MODE OFF";
    backcol = "light";
  }
});

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (istypinyvalue1 === true) {
      value1 += String(box.value);
      console.log(value1);
      input.value = value1;
    } else {
      value2 += String(box.value);
      console.log(value2);
      input.value = value2;
    }
  });
});

del.addEventListener("click", () => {
  if (istypinyvalue1) {
    value1 = value1.slice(0, -1);
    input.value = value1;
    console.log(value1);
  } else {
    value2 = value2.slice(0, -1);
    input.value = value2;
    console.log(value2);
  }
});

opt.forEach((option) => {
  option.addEventListener("click", (event) => {
    input.value = "";

    optval = event.target.value;
    console.log(optval);

    if (value1 !== "" && value2 !== "") {
      console.log("answer");
      console.log(value1, value2);
      ansresult();
    }
    currentoper = optval;
    istypinyvalue1 = false;
  });
});

function ansresult() {
  let ans = 0;
  num1 = Number(value1);
  num2 = Number(value2);

  if (currentoper === "+") {
    ans = num1 + num2;
    console.log(ans);
  } else if (currentoper === "-") {
    ans = num1 - num2;
    console.log(ans);
  } else if (currentoper === "*") {
    ans = num1 * num2;
    console.log(ans);
  } else if (currentoper === "/") {
    ans = num1 / num2;
    console.log(ans);
  }

  input.value = ans;
  value1 = String(ans);
  value2 = "";
  currentoper = "";
}

sqr.addEventListener("click", () => {
  console.log("sqr");
  if (istypinyvalue1 && value1 !== "") {
    value1 = String(Math.sqrt(Number(value1)));
    input.value = value1;
  } else if (value2 !== "") {
    value2 = String(Math.sqrt(Number(value1)));
    input.value = value2;
  }
});

equal.addEventListener("click", () => {
  if (value1 !== "" && value2 !== "") {
    console.log("answer");
    ansresult();
    currentoper = "";
    istypinyvalue1 = true;
    value1 = "";
    value2 = "";
  }
});

clear.addEventListener("click", () => {
  input.value = "";
  value1 = "";
  value2 = "";
  istypinyvalue1 = true;
});
