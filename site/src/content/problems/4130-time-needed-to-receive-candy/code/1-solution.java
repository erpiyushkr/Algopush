class Solution {
    public int candyDistribution(int numAdults, int numChildren) {
        int need = numChildren + 1;                       // Bob's place
        int byChildren = (need + 7) / 8;                  // 8 per bag
        int byEveryone = (numAdults + need + 11) / 12;    // 12 per bag
        return (Math.min(byChildren, byEveryone) - 1) * 5;
    }
}
