class Solution {
    public int maxFreqSum(String s) {
        Map<Character, Integer> freq = new HashMap<>();
        for(char c : s.toCharArray()) {
            freq.put(c, freq.getOrDefault(c, 0) + 1);
        }

        int maxVowel = 0, maxCons = 0;
        for(Map.Entry<Character, Integer> entry : freq.entrySet()) {
            char c = entry.getKey();
            if(c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
                maxVowel = Math.max(maxVowel, entry.getValue());
            } else {
                maxCons = Math.max(maxCons, entry.getValue());
            }
        }
        return maxVowel + maxCons;
    }
}
