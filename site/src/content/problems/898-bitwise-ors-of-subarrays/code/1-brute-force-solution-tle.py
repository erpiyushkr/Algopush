class Solution:
    def subarrayBitwiseORs(self, arr: List[int]) -> int:
        st = set()
        n = len(arr)

        for i in range(n):
            val = 0
            for j in range(i, n):
                val |= arr[j]
                st.add(val)

        return len(st)
