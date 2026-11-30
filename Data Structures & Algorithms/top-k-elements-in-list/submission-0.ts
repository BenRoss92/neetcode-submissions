class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        // return the top X frequent elements in the array (nums)
        // Input: nums = [1,2,2,3,3,3], k = 2

        // Output: [2,3]

        // Input: nums = [7,7], k = 1

        // Output: [7]

        // Array length can be 1
            // If array length is 1 - return array
        
            // If array length is 2 - return array

            // If array is length 2 or less, return array
            // if (nums.length === 1) {
            //     return [nums[0]]
            // }
            // if (nums.length === 2) {
            //     return nums
            // }

            // k will be 1 or greater

            // if k is 1, find most common number in the array
                // ideas:
                    // don't sort - will make algorithm slower
                    // instead: use a hashmap
                        // key = number
                        // value = count
                    // {
                    //     1: 1,
                    //     2: 2,
                    //     3: 3
                    // }

                    // const hashMap = new Map([
                    //     [1, 1],
                    //     [2, 2],
                    //     [3, 3],
                    // ])

                    const hashMap = new Map<number, number>()

                    // iterate over each number in nums array - for loop
                    for (let i = 0; i < nums.length; i++) {
                        const number = nums[i]
                        if (hashMap.has(number)) {
                            const val = hashMap.get(number)
                            hashMap.set(number, val + 1)
                        } else {
                            hashMap.set(number, 1)
                        }
                    }

                    const keysAndVals = Array.from(hashMap.entries())

                    keysAndVals.sort((a, b) => b[1] - a[1])

                    const results: number[] = []

                    for (let i = 0; i < k; i++) {
                        keysAndVals[i][0]
                        results.push(keysAndVals[i][0])
                    }

                    return results

                        // if number key is in the hashmap
                            // get the value of that key
                            // set the value of that key to be the number as the key and the value as the previous value plus 1
                        // if number key is not in the hashmap
                            // // set the value of that key to be the number as the key and the value as 1

                    // Turn hashmap into 2D array
                    // const keysAndVals = Array.from(hashMap.entries())
                    // Can then sort array by the second value in each 2D array in descending order - to have counts in descending order
                    // keysAndVals.sort((a, b) => b[1] - a[1])

                    // numbers will be unique
                    // create a 1D results array
                    // iterate over the array by k times
                    // push each first value of each inner array item into the results array

                    // outside of the loop - return the results array


                    // console.log(hashMap.entries())

                    // return [1]

                    // Maybe don't use a hashmap?

                    // Maybe store them as a Set?
                        // 2D array with number and count
                        // [[1, 1], [2, 2], [3, 3]]
                    
                    

    }
}
