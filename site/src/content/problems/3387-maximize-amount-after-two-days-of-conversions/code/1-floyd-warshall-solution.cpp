#include <unordered_map>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

class Solution {
public:
    unordered_map<string, unordered_map<string, double>> buildGraph(vector<vector<string>>& pairs, vector<double>& rates) {
        unordered_map<string, unordered_map<string, double>> graph;
        for (int i = 0; i < pairs.size(); ++i) {
            string from = pairs[i][0], to = pairs[i][1];
            double rate = rates[i];
            graph[from][to] = rate;
            graph[to][from] = 1.0 / rate;
        }
        return graph;
    }

    unordered_map<string, unordered_map<string, double>> floydWarshall(unordered_map<string, unordered_map<string, double>>& graph) {
        vector<string> currencies;
        for (auto& pair : graph) currencies.push_back(pair.first);

        unordered_map<string, unordered_map<string, double>> dist;
        for (auto& from : currencies) {
            for (auto& to : currencies) {
                if (from == to) dist[from][to] = 1.0;
                else if (graph[from].count(to)) dist[from][to] = graph[from][to];
                else dist[from][to] = 0.0;
            }
        }

        for (auto& k : currencies) {
            for (auto& i : currencies) {
                for (auto& j : currencies) {
                    dist[i][j] = max(dist[i][j], dist[i][k] * dist[k][j]);
                }
            }
        }
        return dist;
    }

    double maxAmount(string initialCurrency, vector<vector<string>>& pairs1, vector<double>& rates1, vector<vector<string>>& pairs2, vector<double>& rates2) {
        auto graph1 = buildGraph(pairs1, rates1);
        auto graph2 = buildGraph(pairs2, rates2);
        auto day1Rates = floydWarshall(graph1);
        auto day2Rates = floydWarshall(graph2);

        unordered_map<string, double> day1Amounts;
        for (auto& currency : day1Rates) {
            if (day1Rates[initialCurrency].count(currency.first)) {
                day1Amounts[currency.first] = day1Rates[initialCurrency][currency.first];
            }
        }
        day1Amounts[initialCurrency] = 1.0;

        double maxAmount = 1.0;
        for (auto& [currency, amount] : day1Amounts) {
            if (day2Rates.count(currency)) {
                maxAmount = max(maxAmount, amount * day2Rates[currency][initialCurrency]);
            }
        }

        return maxAmount;
    }
};
