import java.util.*;

class Paging {
    static int lru(int[] pages, int frames) {
        // "true" keeps the entries in the order of their last use
        Map<Integer, Boolean> memory = new LinkedHashMap<>(16, 0.75f, true) {
            @Override
            protected boolean removeEldestEntry(Map.Entry<Integer, Boolean> eldest) {
                return size() > frames;
            }
        };
        int faults = 0;
        for (int page : pages) {
            if (memory.get(page) == null) {
                faults++;
                memory.put(page, true);
            }
        }
        return faults;
    }
}
