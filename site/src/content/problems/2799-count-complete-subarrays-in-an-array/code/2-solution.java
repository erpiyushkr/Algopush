class Solution {
    public int countCompleteSubarrays(int[] nums) {
        int n = nums.length;
        Set<Integer> distinct = new HashSet<>();
        for (int num : nums) distinct.add(num);
        int totalDistinct = distinct.size();

        Map<Integer, Integer> window = new HashMap<>();
        int left = 0, count = 0;

        for (int right = 0; right < n; right++) {
            window.put(nums[right], window.getOrDefault(nums[right], 0) + 1);

            while (window.size() == totalDistinct) {
                count += n - right;
                window.put(nums[left], window.get(nums[left]) - 1);
                if (window.get(nums[left]) == 0) {
                    window.remove(nums[left]);
                }
                left++;
            }
        }

        return count;
    }
}
