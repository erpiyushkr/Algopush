class Solution:
    def makeFancyString(self, s: str) -> str:
        chars = list(s)
        writer = 0
        count = 0
        for reader in range(len(chars)):
            if reader > 0 and chars[reader] == chars[reader-1]:
                count += 1
            else:
                count = 1
            if count < 3:
                chars[writer] = chars[reader]
                writer += 1
        return ''.join(chars[:writer])
