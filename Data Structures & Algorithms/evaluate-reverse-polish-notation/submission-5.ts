class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens: string[]): number {
        // ["5","2","-"] => // 5 - 2 => 3

        // division truncates towards 0 => use Math.floor() when dividing to get whole number?

        // Input: tokens = ["1","2","+","3","*","4","-"]
        // Output: 5
        // Explanation: ((1 + 2) * 3) - 4 = 5

        // tokens length is at least 1

        // if tokens is length 1,
            // Return the token - will be a valid expression so must be an operand
        
        // each token can either be:
            // one of: "+", "-", "*", or "/" - operator
            // Or a positive or negative number - operand

        // Take a hint if you need

        // The operands may be integers or the results of other operations.

        if (tokens.length === 1) {
            return Number(tokens[0])
        }

        // Keep a stack that we push each number (operand) onto
        const stack: string[] = []
        let result: number
        // Loop through the tokens array
        for (let tokenIndex = 0; tokenIndex < tokens.length; tokenIndex++) {
            if (tokens[tokenIndex] !== "+"
                && tokens[tokenIndex] !== "-"
                && tokens[tokenIndex] !== "*"
                && tokens[tokenIndex] !== "/"
            ) {
                // console.log('operand', tokens[tokenIndex])
                stack.push(tokens[tokenIndex])
                // console.log('stack after pushing', stack)
            } else {
                // console.log('operator', tokens[tokenIndex])
                const lastNum = stack.pop()
                // console.log('lastNum', lastNum)
                const secondLastNum = stack.pop()
                // console.log('secondLastNum', secondLastNum)
                
                if (tokens[tokenIndex] === "+") {
                    result = Number(secondLastNum) + Number(lastNum)
                } else if (tokens[tokenIndex] === "-") {
                    result = Number(secondLastNum) - Number(lastNum)
                } else if (tokens[tokenIndex] === "*") {
                    result = Number(secondLastNum) * Number(lastNum)
                } else if (tokens[tokenIndex] === "/") {
                    result = Math.trunc(Number(secondLastNum) / Number(lastNum))
                }

                // console.log('result', result)

                stack.push(result.toString())

                // console.log('stack', stack)
            }
        }

        return result
        
        // Each time we see a number, push it onto this stack
            // push 5
            // push 2
        // When we have an operator show up
            // Create the expression: 
                // Get the Second last number in the stack
                // Get the last number in the stack
                // Pop the last two numbers off of the stack
                // If e.g. "+", call the 'add' function to add these two numbers together - pass them in as arguments and return the result
                // Return the result in that function
                // Push that result onto the stack
        

        // Walk through an example to see what logic should be

        // ["5","2","-"] => // 5 - 2 => 3
        // Go through the tokens array - loop through each token
            // If the token is a number i.e. not an operator - i.e. if the string does not equal "+", "-", "*", or "/"
                // Remember that operand - i.e. remember 5 (tokens[0])
            // Else if the token is an operator - "+", "-", "*", or "/"
                // ???
        // After looping - Return result - result of expression

        // division truncates towards 0 => use Math.floor() when dividing to get whole number?

        // Input: tokens = ["1","2","+","3","*","4","-"]
        // Output: 5
        // Explanation: ((1 + 2) * 3) - 4 = 5
    }
}
