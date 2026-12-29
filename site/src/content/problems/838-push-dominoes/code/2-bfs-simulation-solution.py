class Solution:
    def pushDominoes(self, dominoes: str) -> str:
        n = len(dominoes)
        q = collections.deque()
        time = [-1] * n
        force = ['.'] * n

        # Initialize queue
        for i in range(n):
            if dominoes[i] != '.':
                q.append(i)
                time[i] = 0
                force[i] = dominoes[i]

        # Process dominoes
        while q:
            i = q.popleft()
            if force[i] == 'L' and i > 0:
                if time[i-1] == -1:
                    time[i-1] = time[i] + 1
                    force[i-1] = 'L'
                    q.append(i-1)
                elif time[i-1] == time[i] + 1:
                    force[i-1] = '.'
            elif force[i] == 'R' and i < n-1:
                if time[i+1] == -1:
                    time[i+1] = time[i] + 1
                    force[i+1] = 'R'
                    q.append(i+1)
                elif time[i+1] == time[i] + 1:
                    force[i+1] = '.'

        return ''.join(force)
