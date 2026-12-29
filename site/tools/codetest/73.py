"""Runs every published solution for problem 73 on 406 grids. python3 tools/codetest/73.py"""
import random, subprocess, os, glob, tempfile, shutil
from typing import List
from concurrent.futures import ThreadPoolExecutor
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../src/content/problems/73-set-matrix-zeroes/code/'); T = tempfile.mkdtemp() + '/'
random.seed(4); cases = [[[0]], [[5]], [[1, 0]], [[1], [0]], [[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]], [[1, 2, 0], [4, 0, 6], [7, 8, 9]]]
for _ in range(400):
    m, n = random.randint(1, 7), random.randint(1, 7); cases.append([[random.choice([0, 1, 2, -3, 7, 9, 4, 8]) if random.random() < random.choice([.3, .9]) else 6 for _ in range(n)] for _ in range(m)])
want = [' '.join(str(0 if 0 in a[r] or any(x[c] == 0 for x in a) else a[r][c]) for r in range(len(a)) for c in range(len(a[0]))) for a in cases]
inp = f'{len(cases)}\n' + '\n'.join(f'{len(a)} {len(a[0])} ' + ' '.join(str(v) for r in a for v in r) for a in cases)
def sh(*c, i=None):
    r = subprocess.run(c, input=i, capture_output=True, text=True, timeout=60)
    if r.returncode: raise SystemExit(f'{c}: {r.stderr[:800]}')
    return r.stdout
J = (sorted(glob.glob('/opt/homebrew/Cellar/openjdk*/*/bin')) or [os.path.dirname(shutil.which('javac') or '')])[-1] + '/'
def one(f):
    k, l = os.path.basename(f).rsplit('.', 1); s = open(f).read(); w = T + k + l; os.makedirs(w)
    if l == 'py':
        ns = {'List': List}; exec(s, ns); o = []
        for a in cases: b = [r[:] for r in a]; ns['Solution']().setZeroes(b); o.append(' '.join(str(v) for r in b for v in r))
        out = '\n'.join(o)
    elif l == 'js':
        open(w + '/a.js', 'w').write(s + "\nconst L=require('fs').readFileSync(0,'utf8').split('\\n');for(let i=1;i<=+L[0];i++){const v=L[i].split(' ').map(Number),[m,n]=v,a=[];for(let r=0;r<m;r++)a.push(v.slice(2+r*n,2+r*n+n));setZeroes(a);console.log(a.flat().join(' '))}"); out = sh('node', w + '/a.js', i=inp)
    elif l == 'cpp':
        open(w + '/a.cpp', 'w').write('#include <vector>\n#include <iostream>\nusing namespace std;\n' + s + 'int main(){int t;cin>>t;while(t--){int m,n;cin>>m>>n;vector<vector<int>>a(m,vector<int>(n));for(auto&r:a)for(int&x:r)cin>>x;Solution().setZeroes(a);for(auto&r:a)for(int x:r)cout<<x<<" ";cout<<"\\n";}}'); sh('clang++', '-std=c++17', '-fsanitize=address', w + '/a.cpp', '-o', w + '/a'); out = sh(w + '/a', i=inp)
    elif l == 'c':
        open(w + '/a.c', 'w').write('#include <stdio.h>\n#include <stdlib.h>\n#include <stdbool.h>\n' + s + 'int main(){int t;scanf("%d",&t);while(t--){int m,n;scanf("%d %d",&m,&n);int**a=malloc(m*sizeof(int*));int*z=malloc(m*sizeof(int));for(int i=0;i<m;i++){z[i]=n;a[i]=malloc(n*sizeof(int));for(int j=0;j<n;j++)scanf("%d",&a[i][j]);}setZeroes(a,m,z);for(int i=0;i<m;i++)for(int j=0;j<n;j++)printf("%d ",a[i][j]);printf("\\n");}}'); sh('clang', '-Wall', '-Werror', '-fsanitize=address', w + '/a.c', '-o', w + '/a'); out = sh(w + '/a', i=inp)
    else:
        open(w + '/Main.java', 'w').write('import java.util.*;\n' + s + '\nclass Main{public static void main(String[] z){Scanner s=new Scanner(System.in);int t=s.nextInt();while(t-->0){int m=s.nextInt(),n=s.nextInt();int[][] a=new int[m][n];for(int[] r:a)for(int i=0;i<n;i++)r[i]=s.nextInt();new Solution().setZeroes(a);StringBuilder b=new StringBuilder();for(int[] r:a)for(int x:r)b.append(x).append(" ");System.out.println(b);}}}'); sh(J + 'javac', w + '/Main.java'); out = sh(J + 'java', '-cp', w, 'Main', i=inp)
    g = [x.strip() for x in out.strip().split('\n')]
    return f'{k}.{l}: ' + (f'PASS ({len(g)} grids)' if g == want else 'FAIL')
with ThreadPoolExecutor(4) as p: R = list(p.map(one, sorted(glob.glob(D + '*.*'))))
print('\n'.join(R)); shutil.rmtree(T); raise SystemExit(any('FAIL' in r for r in R))
