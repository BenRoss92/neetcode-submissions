class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        // create a hashmap containing closing brackets and their matching opening brackets
        const bracketsMap = new Map([
            ["}", "{"],
            ["]", "["],
            [")", "("],
        ])

        // Use a stack
        const stack: string[] = []

        // loop over string
        for (let i = 0; i < s.length; i++) {
            const bracket = s[i];

            // if the bracket is not in the hashmap
                // we can assume it is an opening bracket
                // push it onto the stack
            if (!bracketsMap.has(bracket)) {
                stack.push(bracket)
            } else {
                // if the bracket is in the hashmap
                    // must be a closing bracket
                    // get the opening bracket from the hashmap
                    const openBracket = bracketsMap.get(bracket)
                    const lastStackItem = stack[stack.length - 1]

                    if (lastStackItem === openBracket) {
                        stack.pop()
                    } else {
                        return false
                    }
                    // check whether the last item in the stack matches the opening bracket from the hashmap - may or may not need to check first if stack is empty or not - if no errors, don't need to
                        // if yes - pop the last item (this opening bracket) from the stack
                        // if no - return false
            }

        }

        // if length of stack is empty
        if (stack.length === 0) {
            return true
        } else {
            return false
        }

        // Input: s = "[]"
        // Output: true

        // Input: s = "([{}])"
        // Output: true

        // Input: s = "[(])"
        // Output: false

    }
}
