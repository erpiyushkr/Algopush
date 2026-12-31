class Solution {
    public int countSubarrays(int[] nums) {
        Set<Integer> values = new HashSet<>();
        for (int x : nums) values.add(x);
        return nums.length - values.size();   // every copy after the first one
    }
}
