class Solution {
    trap(height: number[]): number {
        let l = 0;
        let r = height.length - 1;

        let leftMax = 0;
        let rightMax = 0;
        let result = 0;

        while (l < r) {
            if (height[l] < height[r]) {
                if (height[l] >= leftMax) {
                    leftMax = height[l];
                } else {
                    result += leftMax - height[l];
                }

                l++;
            } else {
                if (height[r] >= rightMax) {
                    rightMax = height[r];
                } else {
                    result += rightMax - height[r];
                }

                r--;
            }
        }

        return result;
    }
}