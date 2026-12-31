import java.util.*;

class MaxFlow {
    static long find(int[][] limit, int source, int target) {
        int n = limit.length;
        int[][] room = new int[n][];
        for (int i = 0; i < n; i++) room[i] = limit[i].clone();
        long flow = 0;
        while (true) {
            int[] before = new int[n];
            Arrays.fill(before, -1);
            before[source] = source;
            Deque<Integer> queue = new ArrayDeque<>(List.of(source));
            while (!queue.isEmpty() && before[target] < 0) {   // shortest path with room
                int a = queue.poll();
                for (int b = 0; b < n; b++)
                    if (before[b] < 0 && room[a][b] > 0) { before[b] = a; queue.add(b); }
            }
            if (before[target] < 0) return flow;
            int amount = Integer.MAX_VALUE;
            for (int b = target; b != source; b = before[b])
                amount = Math.min(amount, room[before[b]][b]);
            for (int b = target; b != source; b = before[b]) {
                room[before[b]][b] -= amount;
                room[b][before[b]] += amount;                  // may be taken back later
            }
            flow += amount;
        }
    }
}
