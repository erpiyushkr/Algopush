import java.util.*;

class Cyk {
    // The key of a pair rule is "left right", for example "NP VP".
    static boolean fits(String[] words, Map<String, Set<String>> wordRules,
                        Map<String, Set<String>> pairRules, String start) {
        int n = words.length;
        // table[length][i]: symbols for the part of this length that starts at i
        List<List<Set<String>>> table = new ArrayList<>();
        for (int length = 0; length <= n; length++) {
            table.add(new ArrayList<>());
            for (int i = 0; i < n; i++) table.get(length).add(new HashSet<>());
        }
        for (int i = 0; i < n; i++)
            table.get(1).get(i).addAll(wordRules.getOrDefault(words[i], Set.of()));
        for (int length = 2; length <= n; length++)
            for (int i = 0; i + length <= n; i++)
                for (int cut = 1; cut < length; cut++)
                    for (String left : table.get(cut).get(i))
                        for (String right : table.get(length - cut).get(i + cut))
                            table.get(length).get(i).addAll(
                                pairRules.getOrDefault(left + " " + right, Set.of()));
        return table.get(n).get(0).contains(start);
    }
}
