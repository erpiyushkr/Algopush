int main(){ for(long long v:bellmanFord(5,{{3,4,3},{1,3,2},{2,1,-3},{0,1,4},{0,2,5},{2,4,8}},0))cout<<v<<" "; cout<<"\n"<<(bellmanFord(3,{{0,1,1},{1,2,-2},{2,1,1}},0).empty()?"cycle":"no")<<"\n"; }
