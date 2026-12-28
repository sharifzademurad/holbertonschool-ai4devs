# Bug Reports

## Bug Report - bug1.py
- **File Name**: bug1.py
- **Summary**: Off-by-one error when returning the last n items.
- **Root Cause**: `start_index = len(items) - n + 1` starts one position too late.
- **Resolution**:
  - AI suggestion: `return items[-n:]`.
  - Manual edit: kept the original loop and used `start_index = max(0, len(items) - n)`.
- **Before**: `start_index = len(items) - n + 1`
- **After**: `start_index = max(0, len(items) - n)`
- **Lesson Learned**: Test boundary values such as n = 0, n = len(items) and n > len(items).

## Bug Report - bug2.js
- **File Name**: bug2.js
- **Summary**: Syntax error prevents the script from running.
- **Root Cause**: Missing closing parenthesis in the `if` condition.
- **Resolution**:
  - AI suggestion: add the missing `)`.
  - Manual edit: none.
- **Before**: `if (total > 100 {`
- **After**: `if (total > 100) {`
- **Lesson Learned**: Read the line number in the stack trace and use a linter to catch syntax errors early.

## Bug Report - bug3.py
- **File Name**: bug3.py
- **Summary**: `ZeroDivisionError` for a student with no scores.
- **Root Cause**: The code divides by `len(scores)` without checking for an empty list.
- **Resolution**:
  - AI suggestion: return `0` when the list is empty.
  - Manual edit: none.
- **Before**: `averages[student] = total / len(scores)`
- **After**: `averages[student] = total / len(scores) if scores else 0`
- **Lesson Learned**: Always handle empty collections before dividing.

## Bug Report - bug4.js
- **File Name**: bug4.js
- **Summary**: The total amount is built as a string.
- **Root Cause**: `total` was initialized as `"0"`, so `+=` concatenated values.
- **Resolution**:
  - AI suggestion: initialize `total` with the number `0`.
  - Manual edit: none.
- **Before**: `let total = "0";`
- **After**: `let total = 0;`
- **Lesson Learned**: Initialize accumulators with the correct data type.

## Bug Report - bug5.cpp
- **File Name**: bug5.cpp
- **Summary**: Passing students are reported as failed.
- **Root Cause**: `isPassed` returned `average < 60`, the opposite of the intended condition.
- **Resolution**:
  - AI suggestion: return `average >= 60`.
  - Manual edit: added an empty-list guard to prevent division by zero.
- **Before**: `return average < 60;`
- **After**: `return average >= 60;`
- **Lesson Learned**: Check that a function's result matches its name, and test both outcomes.
