class Solution {
    public int secondsBetweenTimes(String startTime, String endTime) {
        return seconds(endTime) - seconds(startTime);
    }

    private int seconds(String t) {
        int h = Integer.parseInt(t.substring(0, 2));
        int m = Integer.parseInt(t.substring(3, 5));
        int s = Integer.parseInt(t.substring(6, 8));
        return (h * 60 + m) * 60 + s;
    }
}
