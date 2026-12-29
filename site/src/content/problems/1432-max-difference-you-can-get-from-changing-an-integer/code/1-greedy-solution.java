class Solution {
    public int maxDiff(int num) {
        String s = String.valueOf(num);
        char[] arr1 = s.toCharArray();
        char[] arr2 = s.toCharArray();

        int i = 0;
        while (i < arr1.length && arr1[i] == '9') {
            i++;
        }
        if (i < arr1.length) {
            char target = arr1[i];
            for (int j = i; j < arr1.length; j++) {
                if (arr1[j] == target) {
                    arr1[j] = '9';
                }
            }
        }

        if (arr2[0] != '1') {
            char target = arr2[0];
            for (i = 0; i < arr2.length; i++) {
                if (arr2[i] == target) {
                    arr2[i] = '1';
                }
            }
        } else {
            i = 1;
            while (i < arr2.length && (arr2[i] == '0' || arr2[i] == '1')) {
                i++;
            }
            if (i < arr2.length) {
                char target = arr2[i];
                for (int j = i; j < arr2.length; j++) {
                    if (arr2[j] == target) {
                        arr2[j] = '0';
                    }
                }
            }
        }

        return Integer.parseInt(new String(arr1)) -
               Integer.parseInt(new String(arr2));
    }
}
