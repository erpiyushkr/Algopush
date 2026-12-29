class Solution {
    public int maxDifference(String s) {
        int[] freq = new int[26];
        for (char c : s.toCharArray()) {
            freq[c - 'a']++;
        }

        int maxOdd = Integer.MIN_VALUE;
        int minEven = Integer.MAX_VALUE;

        for (int count : freq) {
            if (count == 0) continue;
            if (count % 2 == 1) {
                if (count > maxOdd) maxOdd = count;
            } else {
                if (count < minEven) minEven = count;
            }
        }

        return maxOdd - minEven;
    }
}
