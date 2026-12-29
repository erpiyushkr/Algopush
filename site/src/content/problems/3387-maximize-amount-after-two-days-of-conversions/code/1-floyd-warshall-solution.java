import java.util.*;

class Solution {
    public double maxAmount(String initialCurrency, List<List<String>> pairs1, double[] rates1, List<List<String>> pairs2, double[] rates2) {
        Map<String, Map<String, Double>> graph1 = buildGraph(pairs1, rates1);
        Map<String, Map<String, Double>> graph2 = buildGraph(pairs2, rates2);

        Map<String, Map<String, Double>> day1Rates = floydWarshall(graph1);
        Map<String, Map<String, Double>> day2Rates = floydWarshall(graph2);

        Map<String, Double> day1Amounts = new HashMap<>();
        for (String currency : day1Rates.keySet()) {
            if (day1Rates.containsKey(initialCurrency) && day1Rates.get(initialCurrency).containsKey(currency)) {
                day1Amounts.put(currency, day1Rates.get(initialCurrency).get(currency));
            }
        }
        day1Amounts.put(initialCurrency, 1.0);

        double maxAmount = 1.0;
        for (Map.Entry<String, Double> entry : day1Amounts.entrySet()) {
            String currency = entry.getKey();
            double amount = entry.getValue();
            if (day2Rates.containsKey(currency)) {
                maxAmount = Math.max(maxAmount, amount * day2Rates.get(currency).getOrDefault(initialCurrency, 0.0));
            }
        }

        return maxAmount;
    }

    private Map<String, Map<String, Double>> buildGraph(List<List<String>> pairs, double[] rates) {
        Map<String, Map<String, Double>> graph = new HashMap<>();
        for (int i = 0; i < pairs.size(); i++) {
            String from = pairs.get(i).get(0);
            String to = pairs.get(i).get(1);
            double rate = rates[i];

            graph.putIfAbsent(from, new HashMap<>());
            graph.putIfAbsent(to, new HashMap<>());

            graph.get(from).put(to, rate);
            graph.get(to).put(from, 1.0 / rate);
        }
        return graph;
    }

    private Map<String, Map<String, Double>> floydWarshall(Map<String, Map<String, Double>> graph) {
        List<String> currencies = new ArrayList<>(graph.keySet());
        Map<String, Map<String, Double>> dist = new HashMap<>();

        // Initialize distances
        for (String from : currencies) {
            dist.put(from, new HashMap<>());
            for (String to : currencies) {
                if (from.equals(to)) {
                    dist.get(from).put(to, 1.0);
                } else if (graph.get(from).containsKey(to)) {
                    dist.get(from).put(to, graph.get(from).get(to));
                } else {
                    dist.get(from).put(to, 0.0);
                }
            }
        }

        // Floyd-Warshall algorithm
        for (String k : currencies) {
            for (String i : currencies) {
                for (String j : currencies) {
                    double newDist = dist.get(i).get(k) * dist.get(k).get(j);
                    if (newDist > dist.get(i).get(j)) {
                        dist.get(i).put(j, newDist);
                    }
                }
            }
        }

        return dist;
    }
}
