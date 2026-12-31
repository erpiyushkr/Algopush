class Solution {
    public int elevatorRequests(int n, int[] requests) {
        int floor = 0, time = 0;
        for (int next : requests) {
            time += Math.abs(next - floor);
            floor = next;
        }
        return time;
    }
}
