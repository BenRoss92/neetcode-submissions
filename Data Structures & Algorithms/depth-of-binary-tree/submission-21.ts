/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    maxDepth(root: TreeNode | null): number {
        // Plan 
        // Use recursion to work out the depth of each subtree
        // If a node is null, there is no subtree and therefore no depth to the subtree
            // return 0 (0 is the depth)
        
        // If a node is not null
            // Return 1 for its depth - each node counts as 1 depth
        if (root === null) {
            return 0
        } else {
            const leftDepth = this.maxDepth(root.left)
            const rightDepth = this.maxDepth(root.right)
            return 1 + Math.max(leftDepth, rightDepth)
        }
        // Find out the maximum depth of the node's left child and the node's right child
            // Return 1 for the depth of the tree plus whatever the max depth is of either of its left and right children

        // Complexities
            // Worst case
                // Tree is a chain instead of a balanced tree - each call on the call stack will have to wait until a later call to returns. Call stack will need to wait until the call at the leaf node.
            // Time complexity
                // O(n) - the algorithm inspects every node in the tree - so however many n nodes are in the tree, we need to run the algorithm n times.
                
            // Space complexity
                // Worst case - chain - would be O(n) - none of the calls on the call stack would be able to complete until the only leaf node would be reached.
                // Best case - balanced tree - would be O(log n) - operations might be e.g. finished on the left hand side of the tree while e.g. right hand side operations might still be running - an operation won't have to wait for all other operations to finish.

        // Dry run
            // []
            // returns 0
            // [1,2,3,null,null,4] = 3

                // node 2 returns 1 + 0

                // node 4 returns 1 + 0

                // node 3 returns 1 + 1

                // node 1 returns 1 + max(1, 2) = 1 + 2 = 3

        // Run
        // Submit
    }
}
