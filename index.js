const { mergeTimeRanges } = require('./mergeTimeRanges');

console.log("--- Saralweb SDE Assignment: Merge Discontinuous Time Ranges ---");

// Example 1: Overlap and Gap Merge (Threshold 200)
const ranges1 = [
    [1000, 2000],
    [2500, 4000], // Gap 500 (too big) -> New Range [1000, 2000] finalized.
    [3900, 4100], // Overlap with [2500, 4000] -> Merged to [2500, 4100].
    [8000, 9000], // Gap 3900 (too big) -> New Range [2500, 4100] finalized.
    [9050, 9500]  // Gap 50 (<= 200) -> Merged with [8000, 9000] to [8000, 9500].
];
const threshold1 = 200;
const result1 = mergeTimeRanges(ranges1, threshold1);
console.log("\n[Example 1 - Standard Test]");
console.log(`Input Ranges: ${JSON.stringify(ranges1)}`);
console.log(`Threshold: ${threshold1}ms`);
console.log(`Expected: [[1000, 2000], [2500, 4100], [8000, 9500]]`);
console.log(`Actual Output: ${JSON.stringify(result1)}`);


// Example 2: No Merging (Threshold 4)
const ranges2 = [
    [0, 10],
    [15, 20], // Gap 5 > 4
    [25, 30]  // Gap 5 > 4
];
const threshold2 = 4;
const result2 = mergeTimeRanges(ranges2, threshold2);
console.log("\n[Example 2 - No Merge Test]");
console.log(`Input Ranges: ${JSON.stringify(ranges2)}`);
console.log(`Threshold: ${threshold2}ms`);
console.log(`Expected: [[0, 10], [15, 20], [25, 30]]`);
console.log(`Actual Output: ${JSON.stringify(result2)}`);


// Example 3: Full Merging (Threshold 3)
const ranges3 = [
    [0, 10],
    [12, 15], // Gap 2 <= 3
    [17, 25], // Gap 2 <= 3
    [27, 35]  // Gap 2 <= 3
];
const threshold3 = 3;
const result3 = mergeTimeRanges(ranges3, threshold3);
console.log("\n[Example 3 - Full Merge Test]");
console.log(`Input Ranges: ${JSON.stringify(ranges3)}`);
console.log(`Threshold: ${threshold3}ms`);
console.log(`Expected: [[0, 35]]`);
console.log(`Actual Output: ${JSON.stringify(result3)}`);

// Custom Edge Case 4: Testing overlap, touch, and merge on an unsorted array.
const ranges4 = [
    [500, 600], // Unsorted input to test sorting
    [120, 140], // Overlap, fully contained
    [100, 150], // Start
    [150, 200], // Touch (gap 0)
    [210, 250]  // Gap 10 (merged if threshold >= 10)
];
const threshold4 = 10;
const result4 = mergeTimeRanges(ranges4, threshold4);
console.log("\n[Edge Case 4 - Overlap, Touch, and Gap Merge (Unsorted)]");
console.log(`Input Ranges: ${JSON.stringify(ranges4)}`);
console.log(`Threshold: ${threshold4}ms`);
console.log(`Expected: [[100, 250], [500, 600]]`);
console.log(`Actual Output: ${JSON.stringify(result4)}`);

// Custom Edge Case 5: Testing zero threshold and zero gap (touching ranges)
const ranges5 = [
    [10, 20],
    [30, 40], // Gap 10
    [20, 30], // Touching (Gap 0)
    [40, 50]  // Touching (Gap 0)
];
const threshold5 = 0;
const result5 = mergeTimeRanges(ranges5, threshold5);
console.log("\n[Edge Case 5 - Zero Threshold / Touching Ranges]");
console.log(`Input Ranges: ${JSON.stringify(ranges5)}`);
console.log(`Threshold: ${threshold5}ms`);
console.log(`Expected: [[10, 50]]`); // Should merge 10-20, 20-30, 30-40, 40-50 into [10, 50]
console.log(`Actual Output: ${JSON.stringify(result5)}`);
