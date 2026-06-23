## 📋 Internship Details

* **INTERN ID:** CITS1650
* **FULL NAME:** Jayant Kumar Yadav
* **NO. OF WEEKS:** 1 week
* **PROJECT NAME:** Performance Optimization Lab
* **PROJECT SCOPE:** The objective of this project is to analyze an inefficient, legacy Node.js script, refactor its codebase for readability, and optimize its algorithms for speed. The project demonstrates migrating a data-parsing function from an O(n^2) nested loop architecture to an O(n) Hash Set architecture.

### 🚀 Performance Report

**Changes Made:**
1. **Refactoring:** Renamed ambiguous variables (`d`, `arr`) to descriptive names (`duplicateIDs`, `userIDs`) to adhere to clean code principles. 
2. **Algorithmic Optimization:** Replaced the nested `for` loops and `Array.includes()` method with a JavaScript `Set`. 

**Impact on Performance:**
* The unoptimized algorithm required hundreds of millions of operations to process 50,000 records.
* The optimized algorithm processes the same data in a single pass.
* **Execution Time Decrease:** Reduced execution time from several seconds to roughly ~5-10 milliseconds, resulting in a performance increase of over 99%.
