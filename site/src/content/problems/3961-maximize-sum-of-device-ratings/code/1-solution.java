class Solution {
    public long maxRatings(int[][] units) {
        long sum = 0;
        if (units[0].length == 1) {
            for (int[] device : units) sum += device[0];
            return sum;
        }
        int smallest = Integer.MAX_VALUE, smallestSecond = Integer.MAX_VALUE;
        for (int[] device : units) {
            int first = Integer.MAX_VALUE, second = Integer.MAX_VALUE;   // two smallest units
            for (int x : device) {
                if (x < first) {
                    second = first;
                    first = x;
                } else {
                    second = Math.min(second, x);
                }
            }
            sum += second;
            smallest = Math.min(smallest, first);
            smallestSecond = Math.min(smallestSecond, second);
        }
        return sum - smallestSecond + smallest;          // the collector
    }
}
