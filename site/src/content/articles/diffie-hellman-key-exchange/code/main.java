class DiffieHellman {
    // base ^ exponent % modulus, with repeated squaring (modulus below 2^31)
    static long power(long base, long exponent, long modulus) {
        long result = 1;
        base %= modulus;
        while (exponent > 0) {
            if ((exponent & 1) == 1) result = result * base % modulus;
            base = base * base % modulus;
            exponent >>= 1;
        }
        return result;
    }

    static void exchange() {
        long p = 47, g = 5;                 // public
        long a = 9, b = 14;                 // private: Asha and Ben
        long fromAsha = power(g, a, p);     // 40 goes over the line
        long fromBen = power(g, b, p);      // 27 goes over the line
        System.out.println(fromAsha + " " + fromBen);
        System.out.println(power(fromBen, a, p));    // Asha: 34
        System.out.println(power(fromAsha, b, p));   // Ben:  34
    }
}
