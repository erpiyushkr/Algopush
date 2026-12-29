class Solution {
    public String pushDominoes(String dominoes) {
        int n = dominoes.length();
        Queue<Integer> q = new LinkedList<>();
        int[] time = new int[n];
        char[] force = new char[n];
        Arrays.fill(time, -1);
        Arrays.fill(force, '.');

        // Initialize queue
        for (int i = 0; i < n; i++) {
            if (dominoes.charAt(i) != '.') {
                q.offer(i);
                time[i] = 0;
                force[i] = dominoes.charAt(i);
            }
        }

        // Process dominoes
        while (!q.isEmpty()) {
            int i = q.poll();
            if (force[i] == 'L' && i > 0) {
                if (time[i-1] == -1) {
                    time[i-1] = time[i] + 1;
                    force[i-1] = 'L';
                    q.offer(i-1);
                } else if (time[i-1] == time[i] + 1) {
                    force[i-1] = '.';
                }
            } else if (force[i] == 'R' && i < n-1) {
                if (time[i+1] == -1) {
                    time[i+1] = time[i] + 1;
                    force[i+1] = 'R';
                    q.offer(i+1);
                } else if (time[i+1] == time[i] + 1) {
                    force[i+1] = '.';
                }
            }
        }

        return new String(force);
    }
}
