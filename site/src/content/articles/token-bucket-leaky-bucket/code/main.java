class Buckets {
    static int[] tokenBucket(int[] arrivals, int capacity, int rate) {
        int tokens = capacity;
        int[] sent = new int[arrivals.length];
        for (int second = 0; second < arrivals.length; second++) {
            if (second > 0) tokens = Math.min(capacity, tokens + rate);
            sent[second] = Math.min(arrivals[second], tokens);   // the rest is dropped
            tokens -= sent[second];
        }
        return sent;
    }

    static int[] leakyBucket(int[] arrivals, int capacity, int rate) {
        int waiting = 0;
        int[] sent = new int[arrivals.length];
        for (int second = 0; second < arrivals.length; second++) {
            waiting = Math.min(capacity, waiting + arrivals[second]);   // overflow is dropped
            sent[second] = Math.min(waiting, rate);
            waiting -= sent[second];
        }
        return sent;
    }
}
