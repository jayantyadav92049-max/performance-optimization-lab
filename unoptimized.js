// unoptimized.js
const fs = require('fs');

// Generate a mock dataset of 50,000 user IDs with some duplicates
const generateData = () => {
    let arr = [];
    for (let i = 0; i < 50000; i++) {
        arr.push(Math.floor(Math.random() * 45000)); 
    }
    return arr;
};

function doWork(data) {
    let d = [];
    // INEFFICIENT: Nested loop to find duplicates O(n^2)
    for (let i = 0; i < data.length; i++) {
        for (let j = i + 1; j < data.length; j++) {
            if (data[i] === data[j] && !d.includes(data[i])) {
                d.push(data[i]);
            }
        }
    }
    return d;
}

const myData = generateData();

console.log("Starting unoptimized process...");
console.time("Execution Time (Unoptimized)");
const res = doWork(myData);
console.timeEnd("Execution Time (Unoptimized)");
console.log(`Found ${res.length} duplicates.`);