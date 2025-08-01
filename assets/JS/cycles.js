// 1 (while)

let a = 25;
while (a >= 0) {
    console.log(a);
    a--;
}

// 1 (do..while)

let b = 25;
do {
    console.log(b);
    b--;
} while (b >= 0 );

// 1 (for)

for (let c = 25; c >= 0; c--) {
    console.log(c);
}

// 2 (while)

let aa = 10;

while (aa <= 50) {
    console.log(aa);
    aa += 5;
}

// 2 (do..while)

let bb = 10;

do {
    console.log(bb);
    bb += 5;
} while (bb <= 50);

// 2 (for)

for (let cc = 10; cc <=50; cc += 5) {
    console.log(cc);
}

// 3 (while)

let i = 1;
let sum1 = 0;

while (i <= 100) {
    sum1 +=i;
    i++;
}

console.log(sum1);

// 3 (do..while)

let k = 1;
let sum2 = 0;

do {
    sum2 +=k;
    k++;
}
while (k <= 100); 

console.log(sum2);

// 3 (for)

let sum3 = 0;

for (let n = 1; n <= 100; n++) {
    sum3 +=n;
}

console.log(sum3);