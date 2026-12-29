class Solution {
    public int minDeletion(String s, int k) {
        Map<Character, Integer> freq = new HashMap<>();
        for(char c : s.toCharArray()) {
            freq.put(c, freq.getOrDefault(c, 0) + 1);
        }

        List<Character> chars = new ArrayList<>(freq.keySet());
        int m = chars.size();
        int minDel = Integer.MAX_VALUE;

        for(int mask = 0; mask < (1 << m); mask++) {
            int bits = Integer.bitCount(mask);
            if(bits > k) continue;

            int sum = 0;
            for(int i = 0; i < m; i++) {
                if((mask & (1 << i)) != 0) {
                    sum += freq.get(chars.get(i));
                }
            }
            minDel = Math.min(minDel, s.length() - sum);
        }
        return minDel;
    }
}
