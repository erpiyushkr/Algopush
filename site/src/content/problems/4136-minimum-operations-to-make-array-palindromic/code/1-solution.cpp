class Solution {
public:
    int minOperations(vector<int>& nums) {
        int n = nums.size(), answer = 0;
        for (int x : nums) parent[x] = x;
        for (int i = 0; i < n / 2; i++) {
            int a = find(nums[i]), b = find(nums[n - 1 - i]);
            if (a != b) {
                parent[a] = b;
                answer++;
            }
        }
        return answer;
    }

private:
    unordered_map<int, int> parent;

    int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];   // shorten the path
            x = parent[x];
        }
        return x;
    }
};
