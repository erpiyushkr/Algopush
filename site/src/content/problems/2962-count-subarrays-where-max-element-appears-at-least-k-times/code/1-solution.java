class Solution {
    public long countSubarrays(int[] nums, int k) {
        int maxNum = Arrays.stream(nums).max().getAsInt();
        long count = 0;
        int n = nums.length;

        for(int i = 0; i < n; i++) {
            int currentMaxCount = 0;
            for(int j = i; j < n; j++) {
                if(nums[j] == maxNum) {
                    currentMaxCount++;
                }
                if(currentMaxCount >= k) {
                    count += (n - j);
                    break;
                }
            }
        }

        return count;
    }
}
