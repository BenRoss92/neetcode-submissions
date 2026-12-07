class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        // Understand
            // Give the k most frequent distinct numbers in the nums array
        
        // Plan
            // nums array can be of length 1 or more
            // k can be 1 or more
            // numbers in nums array can be minus numbers

            // Count how many of each number there are in the array - as a hashmap
            const numsMap = new Map<number, number>()
                // Loop over the array of nums
            for (let i = 0; i < nums.length; i++) {
                const num = nums[i]

                // if the number is already in the hashmap
                    // add 1 to the existing count
                    // get the existing count and add 1 to it
                if (numsMap.has(num)) {
                    const count = numsMap.get(num)
                    numsMap.set(num, count + 1)
                } else {
                // else
                    // add it
                        // add num as key and 1 is the count - set it to 1
                        numsMap.set(num, 1)
                }
            }
                // For each num
                    // Put the results into a hashmap

            

            // Create a 2D array containing each number key (distinct number) from the hashmap and only add the distinct number to the index that matches the count of the number
                // Should have a number of empty arrays in this outer array equal to the nums.length + 1 - plus one reasoning: indexes start at 0 but counts start at 1 - we want them to match
            const freqsArr: number[][] = Array.from({length: nums.length + 1 }, () => [])

            // Loop over hashmap items
            for (const [num, count] of numsMap) {
                // [1,1,2,2,3,3]
                // 1 => 2
                // 2 => 2
                // 3 => 2
                // Get the array at freqsArr[count]
                // push the number into that array
                const innerArr = freqsArr[count]
                innerArr.push(num)
                // freqsArr[count] = num
            }
                // Get the num
                // Get the count
                // freqs Array - Set the value at the index of count to be the num 
                 
            console.log(freqsArr)

            // Loop over the 2D frequencies array
                // Loop backwards over the array - we want the highest numbers from the end going backwards, not the other way around
                // freqsArr = [[], [1], [], [3, 4], []]
                // length = 5
                // Start at 4 = length - 1
                // Greater than or equal to 0
            const results: number[] = []

            for (let i = freqsArr.length - 1; i >= 0; i--) {
                const distinctArr = freqsArr[i]
                for (const distinct of distinctArr) {
                    results.push(distinct)
                    if (results.length === k) {
                        return results
                    }
                }
            }

            // for (let i = ; i < freqsArr)

            
                // Push results into a results array
                // N.B. each array item will itself be an array
                    // Need to go over this array in case there is more than one item and push any items from that inner array into the results array

            // Return results array
                

        // Input: nums = [1,2,2,3,3,3], k = 2

        // Output: [2,3]

        // Input: nums = [7,7], k = 1

        // Output: [7]

        // Complexities
        // Code
        // Dry-run
        // Run
        // Submit   
    }
}
