// This function merges discontinuous time ranges within a given threshold with O(N log N) complexity.
const mergeTimeRanges = (ranges, threshold) => {
    // 1. Handling the edge case: If the input is empty or null, returning an empty array.
    if (!ranges || ranges.length === 0) {
        return [];
    }

    // 2. Sorting the ranges based on their start time.
    const sortedRanges = ranges.sort((a, b) => a[0] - b[0]);

    // Initializing the resultant array and the current merged interval.
    const merged = [];
    let currentStart = sortedRanges[0][0];
    let currentEnd = sortedRanges[0][1];

    // 3. Iterating through the sorted ranges starting from the second element. 
    for (let i = 1; i < sortedRanges.length; i++) {
        const [nextStart, nextEnd] = sortedRanges[i];

        // Calculating the gap between the end of the current merged interval and the start of the next.
        const gap = nextStart - currentEnd;

        // Checking the merge condition:
        // Merging if the ranges overlap (gap <= 0), touch (gap = 0), or the gap is within the threshold.
        if (gap <= threshold) {
            // Merge: Extend the end of the current merged interval.
            // We use Math.max to correctly handle two scenarios:
            // 1. Overlap (gap < 0): Takes the maximum end time to encompass both ranges.
            // 2. Contains: If the next range is fully contained (e.g., [100, 500] then [200, 300]),
            //    we still ensure we take the current maximum end time (500).
            currentEnd = Math.max(currentEnd, nextEnd);
        } else {
            // Discontinuous: The gap is greater than the threshold.
            // 4. Finalizing the current merged interval and starting a new one.
            merged.push([currentStart, currentEnd]);
            currentStart = nextStart;
            currentEnd = nextEnd;
        }
    }

    // 5. Pushing the last remaining merged intervalafter the loop
    merged.push([currentStart, currentEnd]);

    return merged;
};

// Exporting the function 
module.exports = {
    mergeTimeRanges
};
