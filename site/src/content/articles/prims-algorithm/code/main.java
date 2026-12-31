import java.util.*;

class Prim {
    // graph.get(p) holds {weight, neighbour}. Returns -1 if it is not connected.
    static long minimumTree(List<List<int[]>> graph) {
        boolean[] inside = new boolean[graph.size()];
        PriorityQueue<int[]> heap = new PriorityQueue<>((p, q) -> Integer.compare(p[0], q[0]));
        heap.add(new int[]{0, 0});
        long total = 0;
        int count = 0;
        while (!heap.isEmpty() && count < inside.length) {
            int[] top = heap.poll();
            int point = top[1];
            if (inside[point]) continue;      // an old, dearer entry
            inside[point] = true;
            total += top[0];
            count++;
            for (int[] edge : graph.get(point))
                if (!inside[edge[1]]) heap.add(edge);
        }
        return count == inside.length ? total : -1;
    }
}
