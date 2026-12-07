class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        // Create a Set from the nums array - so you can find numbers easily
        const uniqueNums = new Set(nums)
        // Create a maxCount of 0
        let maxCount = 0
        // Create a current count of 0
        let currentCount = 0

        // Loop over the Set
        for (let uniqueNum of uniqueNums) {
            console.log(uniqueNum)

            if (uniqueNums.has(uniqueNum - 1)) {
                continue
            } else {
                currentCount = 1
                maxCount = Math.max(currentCount, maxCount)                

                while (uniqueNums.has(uniqueNum + 1)) {
                    currentCount++
                    maxCount = Math.max(currentCount, maxCount)
                    uniqueNum++
                }

            }
        }
        // find where each starting number is
            // Check if there are any numbers lower by 1 than this number
                // If not, it might be a start of a run
                    // Current count - set it to 1
                    // maxCount = Math.max(currentCount, maxCount)
                    // Repeat these steps:
                        // Check if there is a number that is num + 1 in the Set
                            // If yes, add 1 to the current count
                                                // maxCount = Math.max(currentCount, maxCount)

                            // Set the current number to the num + 1 in the Set
                        // Else if no
                            // Reset count to 0
                            // break out of while loop
                            // Move on to next item in the for loop
                // If yes, skip as it's not a start of a run
                    // Move to next number in for loop
            
        
        // Return maxCount
        return maxCount
    }
}
