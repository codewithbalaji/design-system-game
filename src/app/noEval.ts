import { config } from "zod";

// Zod tests whether it may build code from text. The Content Security Policy
// blocks that and logs an error on every visit, so tell Zod not to try.
// App.tsx imports this first, because schemas do the test when they are created.
config({ jitless: true });
