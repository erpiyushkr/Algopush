class Solution {
    public int countSpecialIntegers(int[] nums) {
        List<List<Integer>> at = new ArrayList<>();
        for (int v = 0; v <= 100; v++) at.add(new ArrayList<>());
        for (int i = 0; i < nums.length; i++) at.get(nums[i]).add(i);
        int count = 0;
        for (List<Integer> p : at)
            if (p.size() == 3 && p.get(0) + p.get(2) == 2 * p.get(1)) count++;
        return count;
    }
}
