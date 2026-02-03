for (let i = 1; i <= 135; i++) {
    console.log(i);
}

//2
for (let i = 1; i <= 135; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}

//3
let sum = 0;

for (let i = 0; i <= 135; i++) {
    sum += i;
    console.log("Number is:", i, "Sum:", sum);
}
//4
const X = [1, 4, 2, 12];

for (let i = 0; i < X.length; i++) {
    console.log(X[i]);
}
//5
const X = [2, -3, -1];
let max = X[0];

for (let i = 1; i < X.length; i++) {
    if (X[i] > max) {
        max = X[i];
    }
}

console.log("Max value is:", max);
//6
const X = [2, 1, 3];
let sum = 0;

for (let i = 0; i < X.length; i++) {
    sum += X[i];
}

const average = sum / X.length;
console.log("Average is:", average);
//7
const X = [2, -1, 4, -3];

for (let i = 0; i < X.length; i++) {
    if (X[i] < 0) {
        X[i] = 0;
    }
}

console.log(X);
//8
const x = [1, -4, 0, -1];

for (let i = 0; i < x.length; i++) {
    if (x[i] < 0) {
        x[i] = "Turing";
    }
}

console.log(x);
