class Solution {
    public int[] countTasks(int[] tasks, int[] shifts) {
        int n = tasks.length;
        long[] prefix = new long[n];
        long sum = 0, worked = 0;
        for (int i = 0; i < n; i++) prefix[i] = sum += tasks[i];

        int[] answer = new int[shifts.length];
        for (int j = 0; j < shifts.length; j++) {
            worked += shifts[j];
            if (worked >= sum) {
                worked = 0;                       // the next round starts fresh
                continue;
            }
            int lo = 0, hi = n;                   // first prefix sum above worked
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (prefix[mid] > worked) hi = mid;
                else lo = mid + 1;
            }
            answer[j] = n - lo;
        }
        return answer;
    }
}
