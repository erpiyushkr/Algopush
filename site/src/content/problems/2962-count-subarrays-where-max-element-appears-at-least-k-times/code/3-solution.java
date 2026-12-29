class Solution {
    public long countSubarrays(int[] nums, int k) {
        Map<Integer, Integer> map = new HashMap<>();
        long count = 0;
        int maxNum = Arrays.stream(nums).max().getAsInt();
        int left = 0;
        int n = nums.length;

        for(int right = 0; right < n; right++) {
            map.put(nums[right], map.getOrDefault(nums[right], 0) + 1);

            while(map.getOrDefault(maxNum, 0) >= k) {
                count += (n - right);
                map.put(nums[left], map.get(nums[left]) - 1);
                left++;
            }
        }

        return count;
    }
}
