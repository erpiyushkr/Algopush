class Solution {
    public int[] balancedSplits(String s, String[] queries) {
        int[] first = new int[26], last = new int[26];
        Arrays.fill(first, -1);
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i) - 'a';
            if (first[c] == -1) first[c] = i;
            last[c] = i;
        }

        int[] answer = new int[queries.length];
        for (int k = 0; k < queries.length; k++) {
            int[] events = new int[52];
            int size = 0;
            for (int c = queries[k].charAt(0) - 'a'; c <= queries[k].charAt(1) - 'a'; c++) {
                if (first[c] == -1) continue;
                events[size++] = first[c];
                events[size++] = last[c];
            }
            if (size == 0) continue;         // answer[k] stays 0
            Arrays.sort(events, 0, size);
            int m = size / 2;
            answer[k] = events[m - 1] < events[m] ? events[m - 1] : -1;
        }
        return answer;
    }
}
