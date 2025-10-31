let n = 5; 
for (let i = 0; i < n; i++) {
  let row = "";
  for (let j = 0; j < n; j++) {
    row += "* ";
  }
  console.log(row);
}

let u = 5;
for (let i = 1; i <= u; i++) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += "* ";
  }
  console.log(row);
}

let x = 5;
for (let i = x; i >= 1; i--) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += "* ";
  }
  console.log(row);
}

let a = 5;
for (let i = 1; i <= a; i++) {
  let row = "";
  for (let j = i; j < a; j++) {
    row += " ";
  }

  for (let k = 1; k <= (2 * i - 1); k++) {
    row += "*";
  }
  console.log(row);
}
