class Solution {
    public List<List<Integer>> aggregateTimeSeries(int[][] series1, int[][] series2) {
        int i = 0, j = 0;
        List<List<Integer>> answer = new ArrayList<>();
        while (i < series1.length || j < series2.length) {
            int t1 = i < series1.length ? series1[i][0] : Integer.MAX_VALUE;
            int t2 = j < series2.length ? series2[j][0] : Integer.MAX_VALUE;
            int t = Math.min(t1, t2), sum = 0;
            // the current entry is the next available value
            if (i < series1.length) sum += series1[i][1];
            if (j < series2.length) sum += series2[j][1];
            answer.add(List.of(t, sum));
            if (t1 == t) i++;
            if (t2 == t) j++;
        }
        return answer;
    }
}
