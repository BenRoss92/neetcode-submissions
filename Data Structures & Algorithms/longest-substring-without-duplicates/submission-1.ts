class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        // "abca"
        // "abcbd"
        // "abab"
        // "aaaa"
        // "abab"

        // Sliding window

        // left pointer
        let left = 0;

        // right pointer

        // Use a Set as the valid window
        const validWindow = new Set();

        let currentCount = 0;
        let maxCount = 0;

        // Go through string
        for (let right = 0; right < s.length; right++) {
            const rightChar = s[right];

            while (validWindow.has(rightChar)) {
                validWindow.delete(s[left]);
                left++;
            }

            validWindow.add(rightChar);
            currentCount = right - left + 1;
            maxCount = Math.max(currentCount, maxCount);
        }

        return maxCount;
        // Add characters you haven't seen before in Set to a Set
        // If character has been seen before in the Set
        // Remove characters one by one starting from current left side of window, each time comparing again to see if the right pointer's char is still in the window or not
        // If it still is, keep removing the left-most char from the Set and move the left side by 1, then add the current right character to the window once there are no more duplicates
        // If not anymore, loop over the next char in the string and check if is a duplicate - check if is in the Set
        // At beginning - every time a character is not already in the Set, we add to the current count and set the max count
        // Add one to the count when we're not deleting duplicates
        // the current count should equal the current length of the window - right minus left plus 1 - so no need to increment or decrement a counter. Just record the length of the window when you push something into the Set and then update the maxCount.
    }
}
