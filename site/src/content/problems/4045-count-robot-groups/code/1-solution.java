class Solution {
    public int countGroups(int[] position, int[] speed, int distance) {
        int n = position.length, groups = 1, slowest = speed[n - 1];
        for (int i = n - 2; i >= 0; i--) {
            if (position[i + 1] - position[i] <= distance) continue;   // merged at time 0
            if (speed[i] <= slowest) {                                 // never catches up
                groups++;
                slowest = speed[i];
            }
        }
        return groups;
    }
}
