class Solution {
    public int minPenalty(int period, int[] lights, int[] arrivalTime) {
        int green = 0;
        for (int light : lights) green = Math.max(green, light);
        int penalty = 0;
        for (int t : arrivalTime) {
            int r = t % period;                    // position in the cycle
            if (r >= green) penalty = Math.max(penalty, period - r);
        }
        return penalty;
    }
}
