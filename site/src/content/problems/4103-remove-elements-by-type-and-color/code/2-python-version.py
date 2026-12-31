class Solution:
    def canRemoveAll(self, types: list[int], colors: list[int], groupSize: list[int]) -> bool:
        row = list(zip(types, colors))
        found = True
        while found:
            found = False
            for i, item in enumerate(row):
                size = groupSize[item[0]]
                if row[i:i + size] == [item] * size:
                    del row[i:i + size]
                    found = True
                    break
        return not row
