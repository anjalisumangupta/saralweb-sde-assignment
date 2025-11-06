# Saralweb SDE Assignment – November 2025 

### Problem: Merge Discontinuous Time Ranges  
**Candidate :** Anjali Gupta  

## Problem Statement
Implement a Node.js module to **merge discontinuous time ranges**.  
Each range is represented as `[start, end)` using UNIX timestamps (ms).  
Overlapping or nearly-contiguous ranges (gap ≤ threshold) should be merged into continuous intervals.


**Modularity:** Implemented in a clean, reusable Node.js module (mergeTimeRanges.js).

**Efficiency:** This solution achieves the optimal time complexity for interval problems.

## 1. Algorithm and Time Complexity -

Time Complexity: O(N log N)

Sorting: Input ranges array is sorted on the basis of start time. a[0] - b[0] Time Complexity: O(N log N)

Merging: Only one linear pass through the sorted array is needed to merge (or finalize) the intervals. This iteration is O(N).


## 2. How to Run:

## Setup
```bash
npm install

npm start

