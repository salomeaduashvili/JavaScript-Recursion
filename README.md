# JavaScript Recursion Exercises

This project contains a set of **JavaScript recursion exercises** designed to strengthen understanding of recursive thinking, base cases, and problem decomposition.
Each task is wrapped in a function and is called seperatly

ეს პროექტი შეიცავს **JavaScript-ის რეკურსიული სავარჯიშოების** ნაკრებს, რომელიც შექმნილია რეკურსიული აზროვნების, საბაზისო შემთხვევებისა და პრობლემის დაშლის გაგების გასაძლიერებლად.
თითოეული დავალება შესრულებულია ფუნქციაში და გამოიძახება ცალკე.

---

## ✨ Functionality / ფუნქციონალი

### 1️⃣ Fibonacci Sequence/ფიბობაჩის რიცხვი

A recursive function that returns the **n-th Fibonacci number**.

- Base cases: `n === 0`, `n === 1`
- Recursive case: `f(n) = f(n-1) + f(n-2)`

Demonstrates classic recursion with multiple recursive calls

---

### 2️⃣ Multiplication Using Recursion/გამრავლება რეკურსიით

A function that multiplies two numbers **without using the `*` operator**.

- Uses repeated addition
- Base case when `b === 0`

Shows how arithmetic operations can be built recursively

---

### 3️⃣ Sum of Array Elements/ მასივის რიცხვების ჯამი

A recursive function that calculates the **sum of numbers in an array**.

- Base case: empty array
- Recursive step: remove last element and add it to the sum

Introduces recursion with arrays

---

### 4️⃣ Pyramid Printing/პირამიდის გამოპრინტვა

A function that prints a **pyramid pattern** based on height `n`.

Example for `n = 3`:

```
#
##
###
```

Demonstrates recursion combined with console output order

---

### 5️⃣ Palindrome Check/პალინდრომის შემოწმება

A recursive function that checks whether a given word is a **palindrome**.

- Compares first and last characters
- Recursively checks the inner substring

Shows string manipulation with recursion

---

### 6️⃣ Factorial Calculation/ფაქტორიალის გამოთვლა

A recursive function that calculates the **factorial of a number**.

- Base case: `0! = 1`
- Recursive case: `n * factorial(n - 1)`

One of the simplest and most common recursion examples

---

### 7️⃣ Even or Odd Check/ლუწისა და კენტის შემოწმება

A recursive function that determines whether a number is **even or odd**.

- Subtracts `2` until reaching `0` (even) or `1` (odd)

Demonstrates logical recursion without arithmetic operators

---

## 🚀 Run the project / გაშვება

1. Install Node.js
2. Run the script:

```bash
node script.js
```

---

## 📝 Technologies Used / გამოყენებული ტექნოლოგიები

- **JavaScript**
- **Node.js**

---
