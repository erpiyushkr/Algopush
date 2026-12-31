class Pairs {
    // numbers must be sorted. An empty result means: there is no such pair.
    static int[] withSum(int[] numbers, long target) {
        int left = 0, right = numbers.length - 1;
        while (left < right) {
            long total = (long) numbers[left] + numbers[right];
            if (total == target) return new int[]{numbers[left], numbers[right]};
            if (total < target) left++;  // too small: we need a larger number
            else right--;                // too large: we need a smaller number
        }
        return new int[0];
    }
}
