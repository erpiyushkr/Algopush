class Solution {
    public List<Integer> findGoodIntegers(int n) {
        Map<Integer, Integer> ways = new HashMap<>();
        for (int a = 1; a < 1000 && 2 * a * a * a <= n; a++)
            for (int b = a; b <= 1000 && a * a * a + b * b * b <= n; b++)
                ways.merge(a * a * a + b * b * b, 1, Integer::sum);
        List<Integer> good = new ArrayList<>();
        for (var entry : ways.entrySet())
            if (entry.getValue() >= 2) good.add(entry.getKey());
        Collections.sort(good);
        return good;
    }
}
