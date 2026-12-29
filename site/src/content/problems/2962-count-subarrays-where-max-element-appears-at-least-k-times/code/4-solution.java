class Solution {
    public long countSubarrays(int[] nums, int k) {
        int n = nums.length;
        long maxCount = 0;
        long count = 0;
        int maxNum = Arrays.stream(nums).max().getAsInt();
        int left = 0;

        for(int right = 0; right < n; right++) {
            if(nums[right] == maxNum)
                maxCount++;

            while(maxCount >= k) {
                count += (n - right);
                if(nums[left] == maxNum)
                    maxCount--;
                left++;
            }
        }
        return count;
    }
}
