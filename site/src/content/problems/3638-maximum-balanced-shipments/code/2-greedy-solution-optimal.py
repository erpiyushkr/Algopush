class Solution:
    def maxBalancedShipments(self, weights: List[int]) -> int:
        count = 0
        current_max = 0  # 0 means no open shipment (weights are positive)

        for weight in weights:
            if weight < current_max:
                # Lighter than the maximum: close a balanced shipment here
                count += 1
                current_max = 0
            else:
                current_max = weight

        return count
