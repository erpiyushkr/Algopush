class Solution {
  public int minSwaps(int[] nums) {
    int[][] arr = new int[nums.length][2];
    for (int i = 0; i < nums.length; i++) {
      int sum = 0, n = nums[i];
      while (n > 0) {
        sum += n % 10;
        n /= 10;
      }
      arr[i] = new int[] { sum, nums[i] };
    }

    Arrays.sort(arr, (a, b) -> {
      if (a[0] == b[0])
        return a[1] - b[1];
      return a[0] - b[0];
    });

    Map<Integer, Integer> posMap = new HashMap();
    for (int i = 0; i < arr.length; i++)
      posMap.put(arr[i][1], i);

    int swaps = 0;
    for (int i = 0; i < nums.length; i++) {
      while (posMap.get(nums[i]) != i) {
        int target = posMap.get(nums[i]);
        int temp = nums[i];
        nums[i] = nums[target];
        nums[target] = temp;
        swaps++;
      }
    }
    return swaps;
  }
}
