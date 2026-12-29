class Solution {
    public int maxDiff(int num) {
        String s = String.valueOf(num);
        int n = s.length();
        if (n == 1) return 8;

        char[] maxArr = s.toCharArray();
        char maxTarget = 0;
        for (int i = 0; i < n; i++) {
            if (maxArr[i] != '9') {
                maxTarget = maxArr[i];
                break;
            }
        }
        if (maxTarget != 0) {
            for (int i = 0; i < n; i++) {
                if (maxArr[i] == maxTarget) {
                    maxArr[i] = '9';
                }
            }
        }

        char[] minArr = s.toCharArray();
        char minTarget = 0;
        char replaceWith = '0';
        if (minArr[0] != '1') {
            minTarget = minArr[0];
            replaceWith = '1';
        } else {
            for (int i = 1; i < n; i++) {
                if (minArr[i] != '0' && minArr[i] != '1') {
                    minTarget = minArr[i];
                    replaceWith = '0';
                    break;
                }
            }
        }
        if (minTarget != 0) {
            for (int i = 0; i < n; i++) {
                if (minArr[i] == minTarget) {
                    minArr[i] = replaceWith;
                }
            }
        }

        return Integer.parseInt(new String(maxArr)) -
               Integer.parseInt(new String(minArr));
    }
}
