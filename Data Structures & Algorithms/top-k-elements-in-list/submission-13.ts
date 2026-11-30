class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        // count the frequencies
        // number as key
        // count as value
        const hashMap = new Map<number, number>();

        for (let i = 0; i < nums.length; i++) {
            const num = nums[i];

            if (hashMap.has(num)) {
                const count = hashMap.get(num);
                hashMap.set(num, count + 1);
            } else {
                hashMap.set(num, 1);
            }
        }

        console.log(hashMap);

        // create frequency array
        // create an array that has nums length + 1 - to use indexes the same as positions
        // each item should be an empty array - 2D array
        const freqs = Array.from({ length: nums.length + 1 }, () => []);

        // go over each hashMap entry
        for (const [num, count] of hashMap.entries()) {
            freqs[count].push(num);
        }

        // get the number
        // get the count
        // get the index that matches the count
        // add the number to that index
        // make sure you push the number into an array - as you could have more than one of the same number in that sub array
        const results = [];

        // for each item in the freq 2D array - loop over the freq array
        // the freq array length is what?
        // console.log(freqs.length)
        // 7 length
        // only 6 indexes
        // need to start at nums.length or freqs.length - 1
        for (let i = freqs.length - 1; i > 0; i--) {
            const numArray = freqs[i];
            if (numArray.length > 0) {
                // iterate over each item in the numArray
                for (const num of numArray) {
                    results.push(num);
                    if (results.length === k) {
                        return results;
                    }
                }

                // results.push(numArray[0])
            }
        }

        // loop over freqs array backwards
        // for (let i = freqs.length - 1; i > 0; i--) {
        //     const num = freqs[i];
        //     if (num.length > 0) {
        //         console.log(num);
        //         results.push(num);
        //         if (results.length === k) {
        //             return results;
        //         }
        //     }
        // }
        // get whatever the first k amount of numbers are in this array
        // push them into a results array
        // return the results array

        // return results
    }
}
