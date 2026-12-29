import java.util.*;

class Solution {
    public long maxProduct(int[] nums) {
        int n = nums.length;
        Arrays.sort(nums);

        long MAX = 100000;
        long MIN = -100000;

        List<Long> candidates = new ArrayList<>();

        // Strategy 1: Replace with MAX value
        // Replace smallest element
        candidates.add(MAX * nums[n-1] * nums[n-2]);
        // Replace second smallest element
        candidates.add(MAX * nums[0] * nums[n-1]);
        // Replace largest element
        candidates.add(MAX * nums[0] * nums[1]);

        // Strategy 2: Replace with MIN value
        // Replace smallest element
        candidates.add(MIN * nums[n-1] * nums[n-2]);
        // Replace largest element
        candidates.add(MIN * nums[0] * nums[1]);
        // Replace a middle element, keep the smallest and the largest
        candidates.add(MIN * nums[0] * nums[n-1]);

        // Strategy 3: No replacement (original maximum products)
        candidates.add((long)nums[n-1] * nums[n-2] * nums[n-3]);
        candidates.add((long)nums[0] * nums[1] * nums[n-1]);

        return Collections.max(candidates);
    }
}
