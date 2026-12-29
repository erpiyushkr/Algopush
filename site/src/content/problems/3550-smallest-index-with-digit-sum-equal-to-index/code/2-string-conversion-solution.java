class Solution {
    public int smallestIndex(int[] nums) {
        for(int i = 0; i < nums.length; i++) {
            char[] digits = String.valueOf(nums[i]).toCharArray();
            int sum = 0;
            for(char c : digits) sum += c - '0';
            if(sum == i) return i;
        }
        return -1;
    }
}
