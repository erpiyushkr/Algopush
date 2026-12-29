class Solution {
    public int maximumGap(String skill, String station) {
        int n = skill.length();
        int[] first = new int[n];
        for (int i = 0, j = 0; i < n; j++) {
            if (station.charAt(j) == skill.charAt(i)) first[i++] = j;   // earliest station
        }

        int best = 0;
        for (int i = n - 1, j = station.length() - 1; i > 0; j--) {
            if (station.charAt(j) != skill.charAt(i)) continue;
            best = Math.max(best, j - first[i - 1]);                    // j is the latest station
            i--;
        }
        return best;
    }
}
