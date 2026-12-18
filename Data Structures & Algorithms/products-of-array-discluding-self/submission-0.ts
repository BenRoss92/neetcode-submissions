class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const productBefore: number[] = Array.from({ length: nums.length }, () => 0);
        productBefore[0] = 1;
        const productAfter: number[] = Array.from({ length: nums.length }, () => 0);
        productAfter[nums.length - 1] = 1;
        const answer: number[] = Array.from({ length: nums.length }, () => 0);
        let runningProduct = 1;

        for (let index = 1; index < nums.length; index++) {
            runningProduct = nums[index - 1]! * runningProduct;
            // console.log(runningProduct)

            productBefore[index] = runningProduct;
            // console.log(productBefore[index])
        }

        runningProduct = 1;

        for (let index = nums.length - 2; index >= 0; index--) {
            runningProduct = nums[index + 1]! * runningProduct;
            productAfter[index] = runningProduct;
        }

        // console.log(productBefore)
        // console.log(productAfter)

        for (let index = 0; index < nums.length; index++) {
            answer[index] = productBefore[index]! * productAfter[index]! + 0;
        }

        return answer;
    }
}
