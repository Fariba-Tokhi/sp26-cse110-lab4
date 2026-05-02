# Part 1

## Question 1: What is printed by line 9?
**Answer:** `values added: 20`

**Explanation:**
- The function `sumValues` is called with `(10, 10, true)`.
- Since `add` is `true`, the code enters the `if` block.
- `result` is set to `20` (`10 + 10`).
- Line 9 prints the current value of `result`.

---

## Question 2: What is printed by line 13?
**Answer:** `final result: 20`

**Explanation:**
- `result` is declared using `var`.
- `var` uses **function scope**.
- This means `result` is accessible anywhere inside the function.
- Line 13 can still access and print `result`.

---

## Question 3: Why should you NOT use `var`?
**Answer:** Avoid using `var` because it can cause scoping issues, naming conflicts, and unexpected behavior.

**Explanation:**
- `var` ignores block scope.
- It can make debugging harder.
- `let` and `const` are safer to use.

---

## Question 4: What is printed by line 9?
**Answer:** `values added: 20`

**Explanation:**
- The function enters the `if` block because `add` is `true`.
- `result` is declared using `let`.
- `result` is assigned the value `20`.
- Line 9 is inside the same block, so it can access `result`.

---

## Question 5: What is printed by line 13?
**Answer:** `ReferenceError: result is not defined`

**Explanation:**
- `result` is declared using `let`.
- `let` uses **block scope**.
- `result` only exists inside the `if` block.
- After the block ends, `result` is no longer accessible.
- Line 13 causes an error because `result` cannot be found.

---

## Question 6: What is printed by line 9? If the code returns an error, explain why.
**Answer:** Nothing is printed. The code returns an error.

**Explanation:**
- `result` is declared using `const`.
- The code tries to reassign `result`.
- `const` variables cannot be reassigned.
- This causes: `TypeError: Assignment to constant variable`

---

## Question 7: What is printed by line 13?
**Answer:** `ReferenceError: result is not defined`

**Explanation:**
- The code crashes before reaching line 13.
- Even if the first error were fixed, line 13 would still fail.
- `const` is block-scoped, like `let`.
- `result` would not exist outside the `if` block.
