class Solution:
    def maxDiff(self, num: int) -> int:
        s = str(num)
        n = len(s)
        if n == 1:
            return 8

        max_arr = list(s)
        max_target = None
        for i in range(n):
            if max_arr[i] != '9':
                max_target = max_arr[i]
                break
        if max_target is not None:
            for i in range(n):
                if max_arr[i] == max_target:
                    max_arr[i] = '9'

        min_arr = list(s)
        min_target = None
        replace_with = '0'
        if min_arr[0] != '1':
            min_target = min_arr[0]
            replace_with = '1'
        else:
            for i in range(1, n):
                if min_arr[i] != '0' and min_arr[i] != '1':
                    min_target = min_arr[i]
                    replace_with = '0'
                    break
        if min_target is not None:
            for i in range(n):
                if min_arr[i] == min_target:
                    min_arr[i] = replace_with

        return int("".join(max_arr)) - int("".join(min_arr))
