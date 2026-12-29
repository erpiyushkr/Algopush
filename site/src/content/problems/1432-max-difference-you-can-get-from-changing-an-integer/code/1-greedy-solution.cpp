class Solution {
public:
    int maxDiff(int num) {
        string s = to_string(num);
        string s1 = s;
        string s2 = s;

        char target = s1[0];
        int i = 0;
        while (i < s1.length() && s1[i] == '9') {
            i++;
        }
        if (i < s1.length()) {
            target = s1[i];
            while (i < s1.length()) {
                if (s1[i] == target) {
                    s1[i] = '9';
                }
                i++;
            }
        }

        if (s2[0] != '1') {
            target = s2[0];
            for (i = 0; i < s2.length(); i++) {
                if (s2[i] == target) {
                    s2[i] = '1';
                }
            }
        } else {
            i = 1;
            while (i < s2.length() && (s2[i] == '0' || s2[i] == '1')) {
                i++;
            }
            if (i < s2.length()) {
                target = s2[i];
                for (int j = i; j < s2.length(); j++) {
                    if (s2[j] == target) {
                        s2[j] = '0';
                    }
                }
            }
        }

        return stoi(s1) - stoi(s2);
    }
};
