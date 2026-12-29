class Solution {
    public int mirrorDistance(int n) {
        char[] chars = Integer.toString(n).toCharArray();
        int left = 0, right = chars.length - 1;

        while (left < right) {
            char temp = chars[left];
            chars[left] = chars[right];
            chars[right] = temp;
            left++;
            right--;
        }

        int reversed_n = Integer.parseInt(new String(chars));
        return Math.abs(n - reversed_n);
    }
}
