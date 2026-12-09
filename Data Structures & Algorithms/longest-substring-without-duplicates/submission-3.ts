class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        // abca
        // abac
        // abab
        // baab
        // a
        // aaa

        // length of array can be 0 - return 0
        
        // only count when there is a char that isn't in the current window (Set)
        let maxCount = 0
        let currentCount = 0

        // Current count is just the size of the current window + 1 - i.e. right minus left + 1

        let left = 0

        // Use a right pointer in the for loop declaration

        // Use a Set to be the window
        const validWindow = new Set()
        // Sliding window

        // Loop over the string
        for (let right = 0; right < s.length; right++) {
            const rightChar = s[right]
            // // If the char isn't in the valid window yet, add it to the window
            //     // And get the current count
            //     // And update the max count
            
            // else
            
            // // aaa
            // // l=0; r=0; []
            // // l=0; r=0; [a]; maxCount=1
            // // l=0; r=1; [a]; char=a
            // // If the char is already inside of the window
            
            //     // Remove left char from window
            //     // Reduce the window by 1
            //     // Push right char into window
            //     // Don't do: Calculate the current count again based on window size - will have same sized window
            //     // Don't update max count - will be smaller than previous max count
            // // l=1; r=1; []; char=a

            while (validWindow.has(rightChar)) {
                validWindow.delete(s[left])
                left++
            }

            validWindow.add(rightChar)
            currentCount = (right - left) + 1
            maxCount = Math.max(currentCount, maxCount)

            // pwwkew
            // l=0; r=0; []; maxCount=0
            // char=p
            // l=0; r=0; [p]; maxCount=1
            // l=0; r=1; [pw]; maxCount=2
            // l=1; r=2; [w]; maxCount=2; char=w
            // l=2; r=2; []; maxCount=2; char=w; cc=1
            // l=2; r=2; [w]; maxCount=2; char=w

        }

        return maxCount
    }
}
