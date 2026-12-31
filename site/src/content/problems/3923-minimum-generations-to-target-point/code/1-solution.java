class Solution {
    public int minGenerations(int[][] points, int[] target) {
        boolean[] known = new boolean[343];
        List<int[]> all = new ArrayList<>();
        for (int[] p : points) {
            known[id(p)] = true;
            all.add(p);
        }
        int freshFrom = 0;                       // new points start here
        for (int round = 0; ; round++) {
            if (known[id(target)]) return round;
            int end = all.size();
            for (int i = freshFrom; i < end; i++)
                for (int j = 0; j < end; j++) {
                    int[] a = all.get(i), b = all.get(j), c = new int[3];
                    for (int t = 0; t < 3; t++) c[t] = (a[t] + b[t]) / 2;
                    if (!known[id(c)]) {
                        known[id(c)] = true;
                        all.add(c);
                    }
                }
            if (all.size() == end) return -1;    // nothing new
            freshFrom = end;
        }
    }

    private int id(int[] p) {
        return p[0] * 49 + p[1] * 7 + p[2];
    }
}
