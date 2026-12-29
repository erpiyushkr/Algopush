class Solution:
    def subarrayBitwiseORs(self, arr: List[int]) -> int:
        all_ors = set()
        current = set()

        for num in arr:
            # Create new set with current number
            temp = {num}
            # Combine with previous ORs
            for val in current:
                temp.add(val | num)

            current = temp
            all_ors |= current  # Union with global set

        return len(all_ors)
