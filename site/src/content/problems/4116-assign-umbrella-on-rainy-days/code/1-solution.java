class Solution {
    public String[] assignUmbrella(int[] rain) {
        int n = rain.length, alice = 0, bob = 0;
        String[] answer = new String[n];
        for (int i = 0; i < n; i++) {
            boolean both = i + 1 < n && rain[i + 1] == 1;
            if (rain[i] == 0) answer[i] = "None";
            else if (both && alice <= bob) { answer[i] = "Alice"; alice++; }
            else { answer[i] = "Bob"; bob++; }
        }
        return answer;
    }
}
