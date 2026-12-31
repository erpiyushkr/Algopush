#include <map>
#include <set>
#include <string>
#include <vector>
using namespace std;
typedef set<string> Symbols;

bool cyk(const vector<string>& words, const map<string, Symbols>& wordRules,
         const map<pair<string, string>, Symbols>& pairRules, const string& start) {
    int n = words.size();
    // table[length][i]: symbols for the part of this length that starts at i
    vector<vector<Symbols>> table(n + 1, vector<Symbols>(n));
    for (int i = 0; i < n; i++) {
        auto it = wordRules.find(words[i]);
        if (it != wordRules.end()) table[1][i] = it->second;
    }
    for (int length = 2; length <= n; length++)
        for (int i = 0; i + length <= n; i++)
            for (int cut = 1; cut < length; cut++)
                for (const string& left : table[cut][i])
                    for (const string& right : table[length - cut][i + cut]) {
                        auto it = pairRules.find({left, right});
                        if (it != pairRules.end())
                            table[length][i].insert(it->second.begin(), it->second.end());
                    }
    return table[n][0].count(start) > 0;
}
