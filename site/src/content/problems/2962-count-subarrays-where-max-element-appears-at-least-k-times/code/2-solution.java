class Solution {
    public long countSubarrays(int[] nums, int k) {
        int maxNum = Arrays.stream(nums).max().getAsInt();
        long count = 0;
        int maxCount = 0;
        int left = 0;
        int n = nums.length;

        for(int right = 0; right < n; right++) {
            if(nums[right] == maxNum) {
                maxCount++;
            }

            while(maxCount >= k) {
                count += (n - right);
                if(nums[left] == maxNum) {
                    maxCount--;
                }
                left++;
            }
        }

        return count;
    }
}
