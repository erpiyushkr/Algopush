class Solution {
    public int findMirrorException(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        for (int x : nums) seen.add(x);

        for (int x : nums) {
            int rev = 0;
            for (int y = x; y > 0; y /= 10) {
                rev = rev * 10 + y % 10;
            }
            if (!seen.contains(rev)) return x;
        }
        return -1;
    }
}
