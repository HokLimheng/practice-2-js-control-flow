for (let i = 0; i < 5; i++) {
  console.log(i); // 0, 1, 2, 3, 4
}

let j = 0;
while (j < 5) {
  console.log(j);
  j++;
}

// the lord loop
let x = 0;
do {
  console.log(x);
  x++;
} while (x < 5);

// loop in object
let obj = { a: 1, b: 2 };
for (let key in obj) {
  console.log(key, obj[key]); // a 1, b 2
}

let arr = [1, 2, 3];
for (let value of arr) {
  console.log(value); // 1, 2, 3
}

// using continue and break
for (let i = 0; i < 5; i++) {
  if (i === 3) continue;
  console.log(i); // 0, 1, 2, 4
}

for (let i = 0; i < 5; i++) {
  if (i === 3) break;
  console.log(i); // 0, 1, 2
}