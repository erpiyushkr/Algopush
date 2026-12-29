class Solution:
    def subarrayBitwiseORs(self, arr: List[int]) -> int:
        all_ors = set()
        current = set()
        last_size = 0

        for num in arr:
            temp = {num}
            for val in current:
                temp.add(val | num)

            # Early termination if no new ORs
            if len(temp) == last_size and temp == current:
                continue

            last_size = len(temp)
            current = temp
            all_ors |= current

        return len(all_ors)
