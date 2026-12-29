class Solution {
    public int minDeletion(String s, int k) {
        Map<Character, Integer> freq = new HashMap<>();
        for(char c : s.toCharArray()) {
            freq.put(c, freq.getOrDefault(c, 0) + 1);
        }

        List<Integer> counts = new ArrayList<>(freq.values());
        Collections.sort(counts, Collections.reverseOrder());

        int total = 0;
        for(int i = k; i < counts.size(); i++) {
            total += counts.get(i);
        }
        return total;
    }
}
