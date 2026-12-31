import java.util.*;

class LinkState {
    // links.get(r) holds {neighbour, cost}. Result: {cost, next router} per target.
    static int[][] forwardingTable(List<List<int[]>> links, int start) {
        int[][] table = new int[links.size()][];
        PriorityQueue<int[]> heap = new PriorityQueue<>((p, q) -> Integer.compare(p[0], q[0]));
        heap.add(new int[]{0, start, start});
        while (!heap.isEmpty()) {
            int[] top = heap.poll();
            int cost = top[0], router = top[1], first = top[2];
            if (table[router] != null) continue;       // already finished
            table[router] = new int[]{cost, first};
            for (int[] link : links.get(router))
                if (table[link[0]] == null)
                    heap.add(new int[]{cost + link[1], link[0], router == start ? link[0] : first});
        }
        return table;
    }
}
