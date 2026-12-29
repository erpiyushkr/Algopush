class Solution {
    public int[] findEvenNumbers(int[] digits) {
        List<Integer> res = new ArrayList<>();
        int[] count = new int[10];
        for(int d : digits) count[d]++;

        for(int num = 100; num < 999; num += 2) {
            int[] temp = new int[10];
            int n = num;
            temp[n%10]++; n /= 10;
            temp[n%10]++; n /= 10;
            temp[n%10]++;

            if(temp[0] > count[0]) continue;
            boolean valid = true;
            for(int i=1; i<10; i++) {
                if(temp[i] > count[i]) {
                    valid = false;
                    break;
                }
            }
            if(valid) res.add(num);
        }
        return res.stream().mapToInt(i->i).toArray();
    }
}
