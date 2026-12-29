class Solution {
public:
    int maxBalancedShipments(vector<int>& weights) {
        int count = 0;
        int currentMax = 0;  // 0 means no open shipment (weights are positive)

        for (int weight : weights) {
            if (weight < currentMax) {
                // Lighter than the maximum: close a balanced shipment here
                count++;
                currentMax = 0;
            } else {
                currentMax = weight;
            }
        }

        return count;
    }
};
