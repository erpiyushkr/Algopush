int main(){ vector<int> X={3,2,0,3,1,4}; for(int v:tokenBucket(X,4,1))cout<<v<<" "; for(int v:leakyBucket(X,4,1))cout<<v<<" "; }
