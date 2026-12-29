from collections import defaultdict

class Solution:
    def maxAmount(self, initialCurrency: str, pairs1: List[List[str]], rates1: List[float],
                 pairs2: List[List[str]], rates2: List[float]) -> float:

        def build_graph(pairs, rates):
            graph = defaultdict(dict)
            for (from_curr, to_curr), rate in zip(pairs, rates):
                graph[from_curr][to_curr] = rate
                graph[to_curr][from_curr] = 1.0 / rate
            return graph

        def floyd_warshall(graph):
            currencies = list(graph.keys())
            dist = defaultdict(dict)

            # Initialize distances
            for from_curr in currencies:
                for to_curr in currencies:
                    if from_curr == to_curr:
                        dist[from_curr][to_curr] = 1.0
                    elif to_curr in graph[from_curr]:
                        dist[from_curr][to_curr] = graph[from_curr][to_curr]
                    else:
                        dist[from_curr][to_curr] = 0.0

            # Floyd-Warshall algorithm
            for k in currencies:
                for i in currencies:
                    for j in currencies:
                        dist[i][j] = max(dist[i][j], dist[i][k] * dist[k][j])

            return dist

        graph1 = build_graph(pairs1, rates1)
        graph2 = build_graph(pairs2, rates2)

        day1_rates = floyd_warshall(graph1)
        day2_rates = floyd_warshall(graph2)

        day1_amounts = {}
        for currency in day1_rates[initialCurrency]:
            day1_amounts[currency] = day1_rates[initialCurrency][currency]
        day1_amounts[initialCurrency] = 1.0

        max_amount = 1.0
        for currency, amount in day1_amounts.items():
            if currency in day2_rates:
                max_amount = max(max_amount, amount * day2_rates[currency].get(initialCurrency, 0.0))

        return max_amount
