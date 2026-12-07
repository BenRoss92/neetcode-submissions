class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        // slower version
        if (nums.length === 0) {
            return 0
        }

        // Sort the array first
        nums.sort((a, b) => a - b)

        console.log(nums)
        // [0,8,1,5,2]
        // becomes [0,1,2,5,8]
        // create a maxCount = 0
        let maxCount = 0
        let count = 0
        // Create two counters - i and j
        let i = 0
        let j = 1
        // i at 0
        // j at 1
        // Loop over nums array
        for (const num of nums) {
            if (nums[j] - nums[i] === 1) {
                count++
                i++
                j++
                maxCount = Math.max(count, maxCount)
            } else if (nums[j] === nums[i]) {
                i++
                j++
            } else {
                i++
                j++
                maxCount = Math.max(count, maxCount)
                count = 0
            }
        }
        // [0,1,2,5,8]
        // [0,1,2,4,5,7]
        // if j - i === 1
            // add 1 to the current count
            // Move i by 1 = i++
            // Move j by 1 = j++
            // Check Max amount of current count and maxCount - see which is bigger and assign bigger value to maxCount
        // if not
            // don't increase the count
            // Move i by 1 = i++
            // Move j by 1 = j++
            // Check Max amount of current count and maxCount - see which is bigger and assign bigger value to maxCount
            // reset count to 0


        // at end of loop, return maxCount
        return maxCount + 1
        

        // Has to be O(n) time
        // exactly 1 greater than previous element
        // elements can be in any order
        // return length of longest sequence of elements that can be formed

        // Input: nums = [2,20,4,10,3,4,5]
        // [2,3,4,5]

        // Output: 4

        // Input: nums = [0,3,2,5,4,6,1,1]
        // [0,1,2,3,4,5,6]

        // Output: 7

        // Length of array can be 0 or up to 100,000
        // Each number can be any minus or positive number

        // Don't sort the numbers - would give O(n log n) time
        // Can't have two loops - i.e. loop through every number as would be O(n squared)
        // How can we do it without sorting?
            // Ideas:
                // [0,8,1,5,2]



                // [0,8,4,2,9,6,10]
                // [0]
                // []
                // Get the max value


                // Only need to count up longest sequence, 

    }
}
