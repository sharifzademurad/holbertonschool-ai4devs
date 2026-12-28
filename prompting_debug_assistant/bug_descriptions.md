## Bug 1 - bug1.py
**Intended Behavior**: Return the last n items of a list.
**Issue Type**: Off-by-one error.
**Notes**: `start_index` adds `+ 1`, so the function skips the first expected item and fails to return `n` elements when `n <= len(items)`.

## Bug 2 - bug2.js
**Intended Behavior**: Calculate the total price with tax and apply a 10% discount if the total exceeds 100.
**Issue Type**: Syntax error.
**Notes**: Missing closing parenthesis `)` in the `if (total > 100 {` condition prevents the script from parsing.

## Bug 3 - bug3.py
**Intended Behavior**: Compute the average score for each student from a dictionary of score lists.
**Issue Type**: Runtime exception.
**Notes**: Raises `ZeroDivisionError` when a student has an empty list of scores.

## Bug 4 - bug4.js
**Intended Behavior**: Sum the total monetary amount for all items in the shopping cart.
**Issue Type**: Misuse of data types.
**Notes**: `total` is initialized as a string `"0"`, causing string concatenation instead of numeric addition.

## Bug 5 - bug5.cpp
**Intended Behavior**: Return `true` if a student's average grade is 60 or higher, and `false` otherwise.
**Issue Type**: Logical error.
**Notes**: Uses `< 60` instead of `>= 60`, inverting the pass/fail result.