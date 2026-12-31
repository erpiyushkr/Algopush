class Solution {
    private final List<String> result = new ArrayList<>();
    private final StringBuilder text = new StringBuilder();

    public List<String> generateValidStrings(int n, int k) {
        build(n, k);
        return result;
    }

    private void build(int n, int budget) {
        int i = text.length();
        if (i == n) {
            result.add(text.toString());
            return;
        }
        text.append('0');
        build(n, budget);
        text.setLength(i);
        if (i <= budget && (i == 0 || text.charAt(i - 1) == '0')) {
            text.append('1');
            build(n, budget - i);
            text.setLength(i);
        }
    }
}
