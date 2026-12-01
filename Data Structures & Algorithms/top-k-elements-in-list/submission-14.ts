class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        // Plan
        // Store all of the unique numbers and their counts in a hashmap - iterate over nums array to populate the hashmap
        // Place each unique number in an array - each item should be an inner array. And the index of the unique number will correspond to its count in the hashmap
            // For numbers that have the same count, add them to the same index - push onto the same array item
        // Should be a 2D array
        // Then iterate over array backwards from last item to most recent
            // For each item that is a populated array
                // Go through each inner array and push each item into a 1D results array
                // Stop iterating and return the results array when the results array length equals k

        // Complexities
            // worst case
                // Every number in nums array is unique and k is the same number as the length of the nums array
            // time complexity
                // O(n)
            // space complexity
                // O(n)

        // Code
        const numbersCountsMap = new Map<number, number>()

        for (let i = 0; i < nums.length; i++) {
            const num = nums[i]
            if (numbersCountsMap.has(num)) {
                const count = numbersCountsMap.get(num)
                numbersCountsMap.set(num, count + 1)
            } else {
                numbersCountsMap.set(num, 1)
            }
        }

        // Create a counts array that has nums.length + 1 spaces
            // Add an empty array for each item
                // We're not going to populate ones that don't have a corresponding count
        const countsArr: number[][] = Array.from({length: nums.length + 1}, () => [])

        // Loop over hashmap and insert values into the counts array
        for (const [num, count] of numbersCountsMap) {
            // Insert the number (hashmap val - num) at the index that corresponds to the count in the hashmap (count)
            // Get the inner array at that position
            // push the number into that inner array
            const innerArr = countsArr[count]
            innerArr.push(num)
        }

        // console.log(countsArr)

        // Then iterate over the counts array backwards from last item to most recent
            // Counts array has length of nums.length + 1

        const resultsArr: number[] = []

        for (let i = countsArr.length - 1; i > 0; i--) {
            const innerArr = countsArr[i]
            for (const num of innerArr) {
                resultsArr.push(num)

                if (resultsArr.length === k) {
                    return resultsArr
                }
            }
        }

        return []

        // Dry-run

        // Run

        // Submit
    }
}
