class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        // Use binary search to get O(log n) time complexity

        // Don't loop over every number as that would be O(n)

        // array can be 1 or more length

        // numbers can be positive or negative

        // If the target exists in the array, return its index

        // If the number doesn't exist, return -1

        
        // Have two pointers that represent the start and end of the range you want to look at each time
        // left at start: 0
        let left = 0
        // right at end: length - 1
        let right = nums.length - 1
        let mid = 0
        // [-1,0,2,4,6,8], target = 4
        // left=0
        // right=5

        // Don't know how many times we need to do a loop - so use while loop
            // While left pointer is not greater than right pointer - otherwise we've gone too far
        let guard = 0
        while (left <= right) {
        guard++
        if (guard === 10) {
            console.log('guard hit')
            break
        }


        // Split the array in half to find midpoint value
            // Find the index at the middle of the two indexes
                // Round down if is an odd number
                mid = Math.ceil((left + right) / 2)
                console.log('mid index', mid)
                // N.B. Had to look up Math.ceil
                // Math.floor(left + right) / 2
                // [-1,0,2,4,6,8], target = 4
                // mid=3

        // If that midpoint value equals the target value
        console.log('nums[mid]', nums[mid])
        if (nums[mid] === target) {
            // [-1,0,2,4,6,8], target = 4
            // Return the index of that target value
            // Stop looping
            return mid
        } else if (nums[mid] < target) {

        // Else if midpoint value less than target value
            // [-1,0,2,4,6,8], target = 8
            // midpoint value is too low
            // increase midpoint value by 1
            // Move left pointer to where mid was
            left = mid + 1
            console.log('left value', nums[left])
            // Repeat the loop again with new midpoint value

        } else if (nums[mid] > target) {

        // Else if midpoint value greater than target value
            // [-1,0,2,4,6,8], target = 2
            // midpoint value is too high
            // decrease midpoint value by 1
            right = mid - 1
            console.log('right value', nums[right])
            // Repeat the loop again with new midpoint value
        }
        
        
        }

        return -1

    }
}
