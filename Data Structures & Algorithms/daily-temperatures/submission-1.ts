class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        // Have a results array
        const results: number[] = Array.from({length: temperatures.length}, () => 0)

        // stack for waiting days
        const waitingDays: number[] = []

        // loop through the days
        for (let currentDay = 0; currentDay < temperatures.length; currentDay++) {

            // look at current temp for today
            // while the waiting days stack isn't empty and if the current temp is greater than the last waiting day in the stack's temp
            while (waitingDays.length > 0 && temperatures[currentDay] > temperatures[waitingDays[waitingDays.length - 1]]) {
                const difference = currentDay - waitingDays[waitingDays.length - 1]
                results[waitingDays[waitingDays.length - 1]] = difference
                waitingDays.pop()
                // get the difference between the current day and the last day in the stack - current day minus last day in stack
                // get the last day in the stack - waitingDays[waitingDays.length - 1]
                // add that difference to result at position of last day in stack - result[lastWaitingDay]
                // pop that last waiting day from stack - waitingDays.pop()
            }

            // outside of while loop
                // push the current day onto the waiting stack
                waitingDays.push(currentDay)

                // Input: [50, 40, 45, 60, 60, 55]

        // Output: [3, 1, 1, 0, 0, 0]

        // current day | current temp | waiting days | result
        // n/a |  | [0, 0, 0, 0, 0, 0]
        // 0 | 50 | [0] | [0, 0, 0, 0, 0, 0]
        // 1 | 40 | [0, 1] | [0, 0, 0, 0, 0, 0]
        // 2 | 45 | [0, 2] | [0, 1, 0, 0, 0, 0]
        // 3 | 60 | [3] | [3, 1, 1, 0, 0, 0]
        // 4 | 60 | [3, 4] | [3, 1, 1, 0, 0, 0]
        // 5 | 60 | [3, 4, 5] | [3, 1, 1, 0, 0, 0]
        }
        
        return results
    }
}
