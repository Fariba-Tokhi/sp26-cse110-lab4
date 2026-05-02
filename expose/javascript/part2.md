# JavaScript Scope Lab Answers (Short Version)

---

# Part 1

## Q1: ^^^ What will happen at line 12 and why? If the code causes an error, explain why. ^^^
**Answer:** `3`  
**Why:** `var` is function-scoped, so `i` survives after the loop ends and becomes `3`.

---

## Q2: ^^^ What will happen at line 13 and why? If the code causes an error, explain why. ^^^
**Answer:** `150`  
**Why:** `var` is function-scoped, so it keeps the last loop value (`300 * 0.5 = 150`).

---

## Q3: ^^ What will happen at line 14 and why? If the code causes an error, explain why. ^^^
**Answer:** `150`  
**Why:** `finalPrice` is function-scoped, so it keeps the last computed value.

---

## Q4: ^^^ What will this function return? Give a brief explanation why. If the code causes an error, explain why. ^^^
**Answer:** `[50, 100, 150]`  
**Why:** Loop pushes all discounted values into array using function-scoped variables.


## Q5: ^^^ What will happen at line 12 and why?  If the code causes an error, explain why. ^^^ (assume this function is being called like the others: discountPrices([100, 200, 300], 0.5)).
**Answer:** `ReferenceError`  
**Why:** `i` is block-scoped inside the loop and cannot be accessed outside.

---

## Q6: ^^ What will happen at line 13 and why? If the code causes an error, explain why. ^^^
**Answer:** `ReferenceError`  
**Why:** `discountedPrice` only exists inside loop block.

---

## Q7: ^^^ What will happen at line 14 and why? If the code causes an error, explain why. ^^^
**Answer:** `150`  
**Why:** Declared in function scope, so it survives loop and keeps last value.

---

## Q8: ^^^ What will this function return? Give a brief explanation. If the code causes an error, explain why. ^^^
**Answer:** `[50, 100, 150]`  
**Why:** Loop correctly pushes values; console logs do not affect return.

---

## Q9: ^^^ What will happen at line 11 and why? If the code causes an error, explain why. ^^^
**Answer:** `ReferenceError`  
**Why:** `i` is block-scoped to loop only.

---

## Q10: ^^^ What will happen at line 12 and why? If the code causes an error, explain why. ^^^
**Answer:** `3`  
**Why:** `const` is function-scoped here and value is never changed.

---

## Q11: ^^^ What will this function return? Give a brief explanation. If the code causes an error, explain why. ^^^
**Answer:** `[50, 100, 150]`  
**Why:** `const` array can be modified with `.push()`, so values accumulate normally.

## JavaScript Object Notation Answers

1. Accessing the value of the name property in the student object:
student.name

2. Accessing the value of the Grad Year property in the student object:
student['Grad Year']

3. Calling the function for the greeting property in the student object:
student.greeting()

4. Accessing the name property of the object in the Favorite Teacher property in student:
student['Favorite Teacher'].name

5. Access index zero in the array of the courseLoad property of the student object:
student.courseLoad[0]


# Basic Operators & Type Conversion

## Arithmetic

### '3' + 2
**Output:** `'32'`
**Why:** Number 2 is converted to string, so concatenation happens.

---

### '3' - 2
**Output:** `1`
**Why:** The string '3' is converted to number 3, then subtraction is performed.

---

### 3 + null
**Output:** `3`
**Why:** null converts to 0.

---

### '3' + null
**Output:** `'3null'`
**Why:** null becomes string "null", so string concatenation occurs.

---

### true + 3
**Output:** `4`
**Why:** true converts to 1.

---

### false + null
**Output:** `0`
**Why:** false → 0, null → 0.

---

### '3' + undefined
**Output:** `'3undefined'`
**Why:** undefined becomes string "undefined".

---

### '3' - undefined
**Output:** `NaN`
**Why:** undefined converts to NaN, and math with NaN stays NaN.

---

## Comparison

### '2' > 1
**Output:** `true`
**Why:** '2' is converted to number 2.

---

### '2' < '12'
**Output:** `false`
**Why:** String comparison is lexical, so '2' > '1'.

---

### 2 == '2'
**Output:** `true`
**Why:** '2' is converted to number 2.

---

### 2 === '2'
**Output:** `false`
**Why:** Different types (number vs string), no conversion.

---

### true == 2
**Output:** `false`
**Why:** true → 1, so 1 == 2 is false.

---

### true === Boolean(2)
**Output:** `true`
**Why:** Boolean(2) is true, and types match.

---

## Difference between == and ===

- `==` (loose equality):
  - Converts types before comparing.
  - Example: `2 == '2' → true`

- `===` (strict equality):
  - No type conversion.
  - Must be same value AND same type.
  - Example: `2 === '2' → false`

---

## Question 19: Output of the code

When `printNums()` is called, the output will be:

1
4
3
2

