// №1

let age = -5;
if (age > 0) {
    console.log("positive"); // если БОЛЬШЕ 0
}
else if (age < 0) {
    console.log(("negative")); // если МЕНЬШЕ 0
}
else if (age == 0) {
    console.log("zero");
}

// №2

let a = 12, b = 7;
if (a < b) {
    console.log(a);
}
else{
    console.log(b)
}

// №3

let n = 15;
if (n / 3) {
    console.log("yes");
}
else{
    console.log("no")
}

// №4

let N = 7, sum = 0;
for (let i = 1; i <= N; i++) {
    sum += i;
}
console.log(sum);

// №5

for (let i = 1; i <= 15; i++) { // От 1 до 15 (нечётные)
    if(i % 2 !==0) {
    console.log(i);
}
}
