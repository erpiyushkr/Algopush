import java.util.*;

class Banker {
    static List<Integer> safeOrder(int[] available, int[][] holds, int[][] need) {
        int n = holds.length, m = available.length;
        int[] free = available.clone();
        boolean[] done = new boolean[n];
        List<Integer> order = new ArrayList<>();
        boolean found = true;
        while (found) {
            found = false;
            for (int p = 0; p < n; p++) {
                if (done[p]) continue;
                boolean fits = true;
                for (int r = 0; r < m; r++) fits = fits && need[p][r] <= free[r];
                if (!fits) continue;
                for (int r = 0; r < m; r++) free[r] += holds[p][r];
                done[p] = found = true;
                order.add(p);
            }
        }
        return order.size() == n ? order : List.of();   // empty means unsafe
    }

    static boolean canGrant(int p, int[] request, int[] available, int[][] holds, int[][] need) {
        int[] left = available.clone();
        int[][] h = new int[holds.length][], q = new int[need.length][];
        for (int i = 0; i < holds.length; i++) { h[i] = holds[i].clone(); q[i] = need[i].clone(); }
        for (int r = 0; r < request.length; r++) {
            if (request[r] > need[p][r] || request[r] > available[r]) return false;
            left[r] -= request[r];
            h[p][r] += request[r];
            q[p][r] -= request[r];
        }
        return !safeOrder(left, h, q).isEmpty();
    }
}
