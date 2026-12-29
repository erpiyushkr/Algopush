class Solution {
    public List<List<Integer>> filterOccupiedIntervals(int[][] occupiedIntervals, int freeStart, int freeEnd) {
        int[][] a = occupiedIntervals.clone();
        Arrays.sort(a, (x, y) -> Integer.compare(x[0], y[0]));
        List<List<Integer>> answer = new ArrayList<>();
        for (int i = 0; i < a.length; ) {
            int start = a[i][0], end = a[i][1];
            for (i++; i < a.length && a[i][0] <= end + 1; i++) end = Math.max(end, a[i][1]);

            int leftEnd = Math.min(end, freeStart - 1), rightStart = Math.max(start, freeEnd + 1);
            if (start <= leftEnd) answer.add(List.of(start, leftEnd));
            if (rightStart <= end) answer.add(List.of(rightStart, end));
        }
        return answer;
    }
}
