class Solution:
    def maxDiff(self, num: int) -> int:
        s = str(num)
        s1 = list(s)
        s2 = list(s)

        i = 0
        while i < len(s1) and s1[i] == '9':
            i += 1
        if i < len(s1):
            target = s1[i]
            for j in range(i, len(s1)):
                if s1[j] == target:
                    s1[j] = '9'

        if s2[0] != '1':
            target = s2[0]
            for i in range(len(s2)):
                if s2[i] == target:
                    s2[i] = '1'
        else:
            i = 1
            while i < len(s2) and s2[i] in ['0', '1']:
                i += 1
            if i < len(s2):
                target = s2[i]
                for j in range(i, len(s2)):
                    if s2[j] == target:
                        s2[j] = '0'

        return int("".join(s1)) - int("".join(s2))
