# Reflection on AI-Assisted Debugging

## Introduction
In this project I worked with five buggy snippets written in Python, JavaScript and C++. Each one represented a different problem: an off-by-one error, a syntax error, a runtime exception, a data type misuse and a logical error. I used Claude as an AI assistant to diagnose each bug, then applied the fixes, tested them and documented the results. The goal was to see how much AI can be trusted during everyday debugging.

## AI Strengths
The easiest bug for the AI was the syntax error in `bug2.js`. The stack trace pointed to line 7, and the fix was a single missing parenthesis. The division by zero in `bug3.py` and the string initialization in `bug4.js` were also simple, because the symptoms led directly to the cause. For example, the output `'03012'` immediately showed that values were being concatenated:

```diff
- let total = "0";
+ let total = 0;
```

The explanations were clear, and the AI produced them much faster than I could have written them myself.

## AI Weaknesses
The hardest bugs were `bug1.py` and `bug5.cpp`, not because the cause was hidden, but because the first obvious fix was not always complete. In `bug1.py`, the simple change `start_index = len(items) - n` returned duplicated items when `n` was larger than the list. In `bug4.js`, the alternative `Number(total)` removed the leading zero but still returned `3012` instead of `42`. A suggestion can look reasonable and still be wrong.

## Human Role
My trust in the suggestions was moderate to high: good enough as a starting point, but never enough without testing. Human judgment was needed to decide what the program should do. Returning `0` for a student without scores is a design decision, not just a technical one. In `bug5.cpp`, an empty-list guard was added to the fix:

```diff
+ if (grades.empty()) {
+     return false;
+ }
```

The shorter slicing solution for `bug1.py` was also replaced with a longer version that kept the original loop. Practical details, such as putting each file in the exact directory the checker expects, required attention too.

## Conclusion
Overall, AI made the process faster, especially for diagnosis and documentation. It did not remove the need for testing. In real projects, I would treat AI as a quick second reviewer: ask it for likely causes, include the stack trace, compare more than one fix and check edge cases before accepting anything. The developer remains responsible for understanding the code and deciding whether the result matches the intended behavior. A confident explanation is not proof, but a passing test with realistic and boundary inputs gets much closer to it.
