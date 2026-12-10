class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        // return index, not value

        // if doesn't exist, return -1
            // outside of while loop that checks through array

        // Have two pointers to reflect the section of numbers we're looking at currently
        let left = 0
        let right = nums.length - 1
        let midIndex;

        // find the mid point of the array
            // right minus left plus 1 - divided by 2 - round that number down
            // array of length 7 - 7 / 2 - rounded down is 3
            // array of length 8 - 8 / 2 - rounded down is 4
            // assign result to the midpoint

        // while left is not greater than right - when they have not overlapped
            // while left is less than or equal to right

        while (left <= right) {
            midIndex = Math.floor((right + left) / 2)
            if (target === nums[midIndex]) {
        // if the value at the mid point equals the target
            // nums = [-1,0,2,4,6,8], target = 4
            // return the index of midpoint - midIndex
                return midIndex
            } else if (target < nums[midIndex]) {
        // if the target is less than the value at the mid point
            // nums = [-1,0,2,4,6,8], target = 0
            // throw away anything from and including the mid point value and upwards
            // only use one less index than the mid point and below it
            // keep the left index where it is
            // move the right index to be one leess than the current mid point
                right = midIndex - 1
            } else if (target > nums[midIndex]) {
                // if the target is greater than the value at the mid point
            // nums = [-1,0,2,4,6,8], target = 8
            // throw away anything from and including mid point value and below
            // only use one greater index than the mid point and above it
            // keep the right index where it is
            // move the left index to be one greater than the current mid point
                left = midIndex + 1
            }
        }

        return -1
        
        // midIndex | midValue | leftIndex | leftVal | rightIndex | rightVal | target
    //       3      |   4      | 0          | 0       | 5          | 8        | 4 
        // 
    }

}
