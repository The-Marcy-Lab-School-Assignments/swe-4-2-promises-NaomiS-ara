# Short Response Questions

## Question 1: Promise States

What are the three states of a Promise? For each state, explain what it represents and which Promise method (`.then()` or `.catch()`) is used to handle it.

**Your Answer:**
The three states of a promise rejected,pending,resolved.

**Pending** This means the Promise is still waiting.
The result is not ready yet.
Nothing has succeeded or failed.

**Resolved** This means the Promise finished successfully and has a value inside.
We use .then() to get the value.

**Rejected** This means something went wrong and the Promise failed with an error.
We use .catch() to handle the error.

A Promise can be pending (still waiting), resolved/fulfilled (finished successfully — handled with .then()), or rejected (failed with an error — handled with .catch()).

## Question 2: Callback Hell vs. Promise Chaining

Explain why deeply nested callbacks (callback hell) are problematic, and describe how Promise chaining with `.then()` solves this problem.

**Your Answer:**
Callback hell is problematic because nested callbacks make code hard to read, maintain, and handle errors. Promise chaining solves this by allowing asynchronous steps to run in sequence using .then(), creating a cleaner and more readable structure.

## Question 3: Error Handling with `.catch()`

If you have a chain of three `.then()` calls followed by a single `.catch()`, and the second `.then()` throws an error, what happens? Why is this behavior useful?

**Your Answer:**
If the second .then() throws an error, the Promise chain stops and control moves directly to the .catch() block. The remaining .then() calls are skipped. This is useful because it allows centralized error handling for the entire chain.
