class Solution {
    public String[] largestString(int[] nums) {
        String[] answer = new String[nums.length];
        for (int i = 0; i < nums.length; i++) {
            int x = nums[i];
            StringBuilder s = new StringBuilder("z".repeat(x >> 25));   // z is worth 2^25
            for (int bit = 24; bit >= 0; bit--) {
                if ((x >> bit & 1) == 1) s.append((char) ('a' + bit));
            }
            answer[i] = s.toString();
        }
        return answer;
    }
}
