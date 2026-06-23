// optimized.js
const fs = require('fs');

// Generate the exact same mock dataset
const generateMockData = () => {
    const userIDs = [];
    for (let i = 0; i < 50000; i++) {
        userIDs.push(Math.floor(Math.random() * 45000)); 
    }
    return userIDs;
};

// OPTIMIZED: Using a Hash Set for O(n) time complexity
function findDuplicateIDs(data) {
    const seenIDs = new Set();
    const duplicateIDs = new Set();

    for (const id of data) {
        if (seenIDs.has(id)) {
            duplicateIDs.add(id);
        } else {
            seenIDs.add(id);
        }
    }
    
    return Array.from(duplicateIDs);
}

const mockData = generateMockData();

console.log("Starting optimized process...");
console.time("Execution Time (Optimized)");
const duplicateResults = findDuplicateIDs(mockData);
console.timeEnd("Execution Time (Optimized)");
console.log(`Found ${duplicateResults.length} duplicates.`);