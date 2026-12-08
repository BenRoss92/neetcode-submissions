class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        // array can be length of 0 or more

        // []

        // [2,20,1,4]

        // [20, 4, 3, 1]

        // [1, 3, 5, 7]

        // [1,2,3,4]

        // Need to find out whether each number is the start of a run or not

        // A start of a run is when there is no number one less than that number

        // Also need to find out whether there is a number 1 greater than that number - whether it is starting a consecutive sequence or not

        // Need a way to look up what other numbers we have in the array
            // Use a Set
        // Create copy of array as a Set
        const numsSet = new Set(nums)
        
        // Record the longest consecutive sequence - maxCount
        // start maxCount at 0 as could be 0
        let maxCount = 0
        let currentCount = 0
        
        // Loop over each number in array
        for (let i = 0; i < nums.length; i++) {
            let num = nums[i]

            if (!numsSet.has(num - 1)) {
                currentCount = 1
                maxCount = Math.max(currentCount, maxCount)
                while (numsSet.has(num + 1)) {
                    currentCount += 1
                    maxCount = Math.max(currentCount, maxCount)
                    num += 1
                }
                currentCount = 0
            } else {
                continue
            }
        }

        return maxCount
            // Look up whether this is a starting number or not
                // check if number - 1 is in the Set
                    // If not
                        // this may be a starting number
                            // Start the count - set current count to 1
                            // Set max count to be Math.max(currentCount, maxCount)
                            // Look up to see whether this number + 1 is in the Set
                                // While it is a yes
                                    // add 1 to the currentCount
                                    // Set max count to be Math.max(currentCount, maxCount)
                                    // Add 1 to the current number you're looking up - to start the while loop again with a new number
                                // while not a yes - when while loop breaks
                                    // Set current count back to 0
                                    // Don't touch max count
                    // else if it isn't a starting number
                        // Skip until we find a potential starting number

        // return max count
    }
}
