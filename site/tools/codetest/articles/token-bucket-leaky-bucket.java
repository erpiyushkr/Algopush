int[] X={3,2,0,3,1,4}; for(int v:Buckets.tokenBucket(X,4,1))System.out.print(v+" "); for(int v:Buckets.leakyBucket(X,4,1))System.out.print(v+" ");
