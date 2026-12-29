class Solution {
public:
    vector<int> findEvenNumbers(vector<int>& digits) {
        vector<int> res;
        int count[10] = {0};
        for(int d : digits) count[d]++;

        for(int num = 100; num < 999; num += 2) {
            int temp[10] = {0};
            int n = num;
            temp[n%10]++; n /= 10;
            temp[n%10]++; n /= 10;
            temp[n%10]++;

            if(temp[0] > count[0]) continue;
            bool valid = true;
            for(int i=1; i<10; i++) {
                if(temp[i] > count[i]) {
                    valid = false;
                    break;
                }
            }
            if(valid) res.push_back(num);
        }
        return res;
    }
};
