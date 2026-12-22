// Code Detective question bank: output prediction, runtime errors and bug hunting.
// Entry format: [difficulty, kind, language, code, answer, [3 wrong answers], explanation]
//   kind 'output' → "What does this code print?"  (answer = exact stdout; verified by running it)
//   kind 'raises' → "What happens when this code runs?" (answer = error type; verified by running it)
//   kind 'bug'    → a question about what is wrong with the code (stored per entry as the 8th field)

const PY = 'python', JS = 'javascript', JAVA = 'java', CPP = 'cpp';

const ENTRIES = [
  // ═════════════ PYTHON · OUTPUT ═════════════
  ["easy", "output", PY,
`x = [1, 2, 3]
y = x
y.append(4)
print(x)`,
    "[1, 2, 3, 4]", ["[1, 2, 3]", "[4]", "[1, 2, 3, [4]]"],
    "y = x copies the reference, not the list. Both names point to the same list object."],
  ["easy", "output", PY,
`print(7 // 2, 7 % 2)`,
    "3 1", ["3.5 1", "4 1", "3 0.5"],
    "// is floor division and % is the remainder."],
  ["easy", "output", PY,
`print("ab" * 3)`,
    "ababab", ["ab3", "ab ab ab", "TypeError"],
    "Multiplying a string by an int repeats it."],
  ["easy", "output", PY,
`print(len("hello"[1:4]))`,
    "3", ["4", "2", "5"],
    "Slicing [1:4] takes indices 1, 2 and 3 ('ell'). The end index is excluded."],
  ["easy", "output", PY,
`print(bool([]), bool([0]))`,
    "False True", ["False False", "True True", "True False"],
    "An empty list is falsy. A non-empty list is truthy even if it contains 0."],
  ["easy", "output", PY,
`s = "Python"
print(s[-1], s[::-1][:2])`,
    "n no", ["P Py", "n ty", "n on"],
    "s[-1] is the last character. s[::-1] reverses the string to 'nohtyP', and [:2] takes 'no'."],
  ["easy", "output", PY,
`print(2 ** 3 ** 2)`,
    "512", ["64", "36", "81"],
    "** is right-associative: 2 ** (3 ** 2) = 2 ** 9 = 512."],
  ["easy", "output", PY,
`print([i * i for i in range(5) if i % 2])`,
    "[1, 9]", ["[0, 4, 16]", "[1, 4, 9]", "[0, 1, 4, 9, 16]"],
    "i % 2 is truthy for odd i (1 and 3), whose squares are 1 and 9."],
  ["easy", "output", PY,
`a = "hello"
b = a
a += " world"
print(b)`,
    "hello", ["hello world", " world", "None"],
    "Strings are immutable. += creates a new string and rebinds a, so b still refers to the original."],
  ["easy", "output", PY,
`print(list(zip("ab", [1, 2, 3])))`,
    "[('a', 1), ('b', 2)]", ["[('a', 1), ('b', 2), (None, 3)]", "[('a', 'b'), (1, 2)]", "[('ab', 1)]"],
    "zip stops at the shortest input."],
  ["easy", "output", PY,
`print(int("101", 2), int("1A", 16))`,
    "5 26", ["101 1A", "5 16", "3 26"],
    "The second argument is the base: binary 101 = 5 and hex 1A = 26."],
  ["medium", "output", PY,
`def add(item, bucket=[]):
    bucket.append(item)
    return bucket

add(1)
print(add(2))`,
    "[1, 2]", ["[2]", "[1]", "[[1], 2]"],
    "Default arguments are evaluated once, when the function is defined, so the same list is reused across calls."],
  ["medium", "output", PY,
`a = [[0] * 2] * 2
a[0][0] = 5
print(a)`,
    "[[5, 0], [5, 0]]", ["[[5, 0], [0, 0]]", "[[5, 5], [0, 0]]", "[[5, 5], [5, 5]]"],
    "The outer * 2 repeats a reference to the same inner list. Use [[0] * 2 for _ in range(2)] instead."],
  ["medium", "output", PY,
`print(0.1 + 0.2 == 0.3)`,
    "False", ["True", "0.3", "TypeError"],
    "Binary floating point can't represent 0.1 exactly, and 0.1 + 0.2 is 0.30000000000000004. Use math.isclose."],
  ["medium", "output", PY,
`fs = [lambda: i for i in range(3)]
print([f() for f in fs])`,
    "[2, 2, 2]", ["[0, 1, 2]", "[0, 0, 0]", "[3, 3, 3]"],
    "Closures capture the variable i, not its value. By the time they run, i is 2. Use lambda i=i: i to bind it early."],
  ["medium", "output", PY,
`x = 10
def f():
    x = 20
f()
print(x)`,
    "10", ["20", "None", "UnboundLocalError"],
    "Assigning inside f creates a new local x. You need 'global x' to change the outer one."],
  ["medium", "output", PY,
`print(sorted("bAc"))`,
    "['A', 'b', 'c']", ["['b', 'A', 'c']", "['A', 'c', 'b']", "Abc"],
    "Strings sort by code point, so uppercase letters (65–90) come before lowercase (97–122). sorted() returns a list."],
  ["medium", "output", PY,
`t = (1, 2, [3])
t[2].append(4)
print(t)`,
    "(1, 2, [3, 4])", ["(1, 2, [3])", "TypeError", "(1, 2, [3], 4)"],
    "The tuple can't be reassigned, but the list inside it is still mutable."],
  ["medium", "output", PY,
`print(round(2.5), round(3.5))`,
    "2 4", ["3 4", "2 3", "3 3"],
    "Python uses banker's rounding: .5 rounds to the nearest even number."],
  ["medium", "output", PY,
`a = [1, 2, 3, 4, 5]
print(a[1:4:2])`,
    "[2, 4]", ["[2, 3, 4]", "[1, 3]", "[2, 4, 5]"],
    "Start at index 1, stop before 4, step 2: indices 1 and 3."],
  ["medium", "output", PY,
`x = [1, 2, 2, 3]
for i in x:
    if i == 2:
        x.remove(i)
print(x)`,
    "[1, 2, 3]", ["[1, 3]", "[1, 2, 2, 3]", "RuntimeError"],
    "Removing shifts the elements left, so the loop skips the second 2. Don't mutate a list while iterating over it."],
  ["medium", "output", PY,
`print("".join(sorted(set("banana"))))`,
    "abn", ["banana", "aaabnn", "ban"],
    "set() removes duplicates, leaving {'b', 'a', 'n'}, and sorting gives a, b, n."],
  ["medium", "output", PY,
`print(type(1 / 1).__name__, type(4 // 2).__name__)`,
    "float int", ["int int", "float float", "int float"],
    "/ always returns a float in Python 3. // between ints returns an int."],
  ["medium", "output", PY,
`d = {"a": 1, "b": 2}
d["a"] = 3
d["c"] = 4
print(list(d))`,
    "['a', 'b', 'c']", ["['b', 'c', 'a']", "['c', 'b', 'a']", "[3, 2, 4]"],
    "Dicts keep insertion order. Updating an existing key doesn't move it, and list(d) gives the keys."],
  ["medium", "output", PY,
`def counter():
    n = 0
    def inc():
        nonlocal n
        n += 1
        return n
    return inc

c = counter()
c(); c()
print(c())`,
    "3", ["1", "0", "UnboundLocalError"],
    "nonlocal lets inc update n in the enclosing scope, and the closure keeps that state between calls."],
  ["medium", "output", PY,
`print(sum([[1], [2, 3]], []))`,
    "[1, 2, 3]", ["6", "TypeError", "[[1], [2, 3]]"],
    "With start = [], sum concatenates the lists: [] + [1] + [2, 3]. itertools.chain is faster for this."],
  ["medium", "output", PY,
`print(any([]), all([]))`,
    "False True", ["False False", "True True", "True False"],
    "any() of nothing is False. all() of nothing is vacuously True."],
  ["medium", "output", PY,
`def twice(f):
    return lambda x: f(f(x))

@twice
def inc(x):
    return x + 1

print(inc(5))`,
    "7", ["6", "12", "10"],
    "The decorator replaces inc with a function that applies the original twice: 5, then 6, then 7."],
  ["hard", "output", PY,
`g = (x * 2 for x in range(3))
print(sum(g), sum(g))`,
    "6 0", ["6 6", "0 6", "6 12"],
    "Generators can be consumed only once. The second sum sees an exhausted generator."],
  ["hard", "output", PY,
`class A:
    count = 0
    def __init__(self):
        A.count += 1

a, b = A(), A()
a.count = 10
print(A.count, b.count, a.count)`,
    "2 2 10", ["10 10 10", "2 10 10", "0 0 10"],
    "a.count = 10 creates an instance attribute that shadows the class attribute for a only."],
  ["hard", "output", PY,
`def f():
    try:
        return 1
    finally:
        return 2

print(f())`,
    "2", ["1", "None", "SyntaxError"],
    "A return in finally overrides the try block's return. It is a known footgun, and newer Pythons warn about it."],
  ["hard", "output", PY,
`x = [1, 2, 3]
y = x[:]
y[0] = 99
z = x
z[1] = 42
print(x)`,
    "[1, 42, 3]", ["[99, 42, 3]", "[1, 2, 3]", "[99, 2, 3]"],
    "x[:] makes a copy, so changing y doesn't affect x. z is just another name for x."],
  ["hard", "output", PY,
`print(1 < 3 > 2, (1 < 3) > 2)`,
    "True False", ["False False", "True True", "False True"],
    "Chained comparisons mean (1 < 3) and (3 > 2). The parenthesized version compares True > 2, which is 1 > 2."],
  ["hard", "output", PY,
`d = {}
d[1] = "a"
d[1.0] = "b"
d[True] = "c"
print(d)`,
    "{1: 'c'}", ["{1: 'a', 1.0: 'b', True: 'c'}", "{True: 'c'}", "{1: 'a'}"],
    "1, 1.0 and True are equal with the same hash, so they share one key. The first key object is kept and the value is overwritten."],
  ["hard", "output", PY,
`nums = [3, 1, 2]
result = nums.sort()
print(result, nums)`,
    "None [1, 2, 3]", ["[1, 2, 3] [1, 2, 3]", "[1, 2, 3] [3, 1, 2]", "None [3, 1, 2]"],
    "list.sort() sorts in place and returns None. sorted() returns a new list."],
  ["hard", "output", PY,
`items = {"x": 1}
copy = dict(items)
copy["x"] = 2
nested = {"k": [1]}
shallow = dict(nested)
shallow["k"].append(2)
print(items["x"], nested["k"])`,
    "1 [1, 2]", ["2 [1, 2]", "1 [1]", "2 [1]"],
    "dict() makes a shallow copy. Top-level keys are independent, but nested objects are shared."],
  ["hard", "output", PY,
`print([n for n in range(10) if n % 3 == 0][-1])`,
    "9", ["0", "3", "10"],
    "The multiples of 3 below 10 are [0, 3, 6, 9], and [-1] is the last one."],

  // ═════════════ JAVASCRIPT · OUTPUT ═════════════
  ["easy", "output", JS,
`console.log(typeof null);`,
    "object", ["null", "undefined", "number"],
    "This is a historical bug in JavaScript that can't be fixed without breaking the web. Check for null with === null."],
  ["easy", "output", JS,
`console.log("5" + 3, "5" - 3);`,
    "53 2", ["8 2", "53 53", "8 8"],
    "+ with a string concatenates. - converts both operands to numbers."],
  ["easy", "output", JS,
`console.log([10, 1, 3].sort().join(","));`,
    "1,10,3", ["1,3,10", "10,3,1", "3,1,10"],
    "The default sort compares values as strings. Use .sort((a, b) => a - b) for numbers."],
  ["easy", "output", JS,
`console.log(0.1 + 0.2 === 0.3);`,
    "false", ["true", "0.3", "NaN"],
    "IEEE-754 floating point: 0.1 + 0.2 is 0.30000000000000004."],
  ["easy", "output", JS,
`console.log(typeof NaN);`,
    "number", ["NaN", "undefined", "object"],
    "NaN ('Not a Number') is still of type number. Test for it with Number.isNaN()."],
  ["easy", "output", JS,
`console.log(1 == "1", 1 === "1");`,
    "true false", ["true true", "false false", "false true"],
    "== coerces types. === compares without coercion."],
  ["easy", "output", JS,
`console.log("abc".toUpperCase().split("").reverse().join(""));`,
    "CBA", ["ABC", "cba", "C,B,A"],
    "Uppercase the string, split it into characters, reverse them, then join without a separator."],
  ["easy", "output", JS,
`const a = [1, 2, 3];
const b = a;
b.push(4);
console.log(a.length);`,
    "4", ["3", "TypeError", "undefined"],
    "const prevents reassigning the variable, not mutating the array. a and b reference the same array."],
  ["easy", "output", JS,
`let x = 1;
{
  let x = 2;
}
console.log(x);`,
    "1", ["2", "undefined", "SyntaxError"],
    "let is block-scoped, so the inner x is a different variable."],
  ["easy", "output", JS,
`console.log([3, 1, 2].sort((a, b) => b - a).join(" "));`,
    "3 2 1", ["1 2 3", "3 1 2", "2 1 3"],
    "The comparator b − a sorts in descending order."],
  ["medium", "output", JS,
`for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}`,
    "3\n3\n3", ["0\n1\n2", "2\n2\n2", "undefined\nundefined\nundefined"],
    "var is function-scoped, so all callbacks share one i, which is 3 by the time they run. Using let creates a new binding per iteration."],
  ["medium", "output", JS,
`for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}`,
    "0\n1\n2", ["3\n3\n3", "2\n2\n2", "0\n0\n0"],
    "let creates a fresh binding for each loop iteration, so each closure sees its own i."],
  ["medium", "output", JS,
`console.log(x);
var x = 5;`,
    "undefined", ["5", "ReferenceError", "null"],
    "The var declaration is hoisted and initialized to undefined. The assignment stays in place."],
  ["medium", "output", JS,
`console.log([1, 2] + [3]);`,
    "1,23", ["[1, 2, 3]", "6", "1,2,3"],
    "Arrays convert to strings ('1,2' and '3'), which + then concatenates."],
  ["medium", "output", JS,
`console.log(["1", "2", "3"].map(parseInt).join(","));`,
    "1,NaN,NaN", ["1,2,3", "NaN,NaN,NaN", "1,2,NaN"],
    "map passes (value, index), so this calls parseInt('2', 1) and parseInt('3', 2). Both radixes are invalid for those digits."],
  ["medium", "output", JS,
`console.log(Boolean("0"), Boolean(0), !!"");`,
    "true false false", ["false false false", "true true false", "false false true"],
    "Any non-empty string, including '0', is truthy. 0 and the empty string are falsy."],
  ["medium", "output", JS,
`console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");`,
    "A\nD\nC\nB", ["A\nB\nC\nD", "A\nD\nB\nC", "A\nC\nD\nB"],
    "Synchronous code runs first. Microtasks (promises) run before macrotasks (setTimeout)."],
  ["medium", "output", JS,
`const { a = 5, b = 6 } = { a: undefined, b: null };
console.log(a, b);`,
    "5 null", ["5 6", "undefined null", "undefined 6"],
    "Destructuring defaults apply only when the value is undefined, not null."],
  ["medium", "output", JS,
`const a = { x: { y: 1 } };
const b = { ...a };
b.x.y = 2;
console.log(a.x.y);`,
    "2", ["1", "undefined", "TypeError"],
    "Spread makes a shallow copy, so b.x is the same object as a.x. Use structuredClone for a deep copy."],
  ["medium", "output", JS,
`console.log(3 > 2 > 1);`,
    "false", ["true", "TypeError", "1"],
    "It evaluates left to right: (3 > 2) is true, and true > 1 becomes 1 > 1, which is false."],
  ["medium", "output", JS,
`const arr = [1, 2, 3];
arr[10] = 4;
console.log(arr.length);`,
    "11", ["4", "10", "3"],
    "length is one more than the highest index. Indices 3–9 become empty slots."],
  ["medium", "output", JS,
`console.log([1, 2, 3].includes("2"), [1, 2, 3].indexOf(2));`,
    "false 1", ["true 1", "true 2", "false 2"],
    "includes uses strict equality (with NaN treated as equal), so '2' !== 2. indexOf returns the position."],
  ["medium", "output", JS,
`console.log([1, 2, 3].reduce((acc, v) => acc + v, ""));`,
    "123", ["6", "\"6\"", "1,2,3"],
    "The initial value is a string, so + concatenates each number onto it."],
  ["medium", "output", JS,
`function counter() {
  let n = 0;
  return () => ++n;
}
const c = counter();
c(); c();
console.log(c());`,
    "3", ["1", "0", "2"],
    "The arrow function closes over n, which persists between calls."],
  ["medium", "output", JS,
`console.log(null ?? "x", 0 ?? "y", 0 || "z");`,
    "x 0 z", ["x y z", "null 0 z", "x 0 0"],
    "?? falls back only for null or undefined. || falls back for any falsy value, including 0."],
  ["hard", "output", JS,
`async function f() {
  console.log(1);
  await null;
  console.log(2);
}
f();
console.log(3);`,
    "1\n3\n2", ["1\n2\n3", "3\n1\n2", "1\n3"],
    "An async function runs synchronously until its first await. The rest is queued as a microtask."],
  ["hard", "output", JS,
`console.log(0 || "a" && "b" || "c");`,
    "b", ["a", "c", "0"],
    "&& binds tighter than ||, so this is 0 || ('a' && 'b') || 'c', which is 0 || 'b', giving 'b'."],
  ["hard", "output", JS,
`console.log(typeof typeof 1);`,
    "string", ["number", "undefined", "typeof"],
    "typeof 1 is the string 'number', and typeof of any string is 'string'."],
  ["hard", "output", JS,
`console.log(Math.max(), Math.min());`,
    "-Infinity Infinity", ["0 0", "undefined undefined", "Infinity -Infinity"],
    "With no arguments, max returns the identity for 'max', which is -Infinity. min returns Infinity."],
  ["hard", "output", JS,
`console.log("b" + "a" + +"a" + "a");`,
    "baNaNa", ["baaa", "ba+aa", "TypeError"],
    "The unary + in +'a' converts 'a' to a number, giving NaN, which is then concatenated: 'ba' + 'NaN' + 'a'."],
  ["hard", "output", JS,
`function f() {
  return
    { ok: true };
}
console.log(f());`,
    "undefined", ["{ ok: true }", "true", "SyntaxError"],
    "Automatic semicolon insertion ends the statement right after return. Keep the returned value on the same line."],
  ["hard", "output", JS,
`Promise.resolve().then(() => console.log(1)).then(() => console.log(2));
Promise.resolve().then(() => console.log(3)).then(() => console.log(4));`,
    "1\n3\n2\n4", ["1\n2\n3\n4", "3\n4\n1\n2", "1\n3\n4\n2"],
    "Each .then queues its callback as a microtask only after the previous one settles, so the two chains interleave."],
  ["hard", "output", JS,
`const p = new Promise((resolve) => {
  console.log("executor");
  resolve("done");
});
p.then((v) => console.log(v));
console.log("after");`,
    "executor\nafter\ndone", ["after\nexecutor\ndone", "executor\ndone\nafter", "done\nexecutor\nafter"],
    "The Promise executor runs synchronously. The .then callback runs later, as a microtask."],
  ["hard", "output", JS,
`const obj = {
  name: "obj",
  regular() { return this.name; },
};
const fn = obj.regular;
console.log(obj.regular(), fn === obj.regular);`,
    "obj true", ["obj false", "undefined true", "TypeError"],
    "Called as obj.regular(), this is obj. fn is the same function object, though calling fn() alone would lose this."],
  ["hard", "output", JS,
`const s = new Set([1, 2, 2, 3]);
s.add(2);
console.log(s.size, [...s].join(""));`,
    "3 123", ["4 1223", "5 12223", "3 321"],
    "Sets store unique values in insertion order, so adding 2 again changes nothing."],

  // ═════════════ RUNTIME ERRORS ═════════════
  ["easy", "raises", PY,
`age = 25
print("Age: " + age)`,
    "TypeError", ["It prints Age: 25", "ValueError", "SyntaxError"],
    "You can't concatenate str and int. Use an f-string, f\"Age: {age}\", or str(age)."],
  ["easy", "raises", PY,
`d = {"a": 1}
print(d["b"])`,
    "KeyError", ["It prints None", "IndexError", "It prints 0"],
    "A missing key raises KeyError. Use d.get('b') to get None (or a default) instead."],
  ["easy", "raises", PY,
`nums = [1, 2, 3]
print(nums[3])`,
    "IndexError", ["It prints 3", "KeyError", "It prints None"],
    "Valid indices are 0–2. Negative indices count from the end, but 3 is out of range."],
  ["easy", "raises", PY,
`s = "hello"
s[0] = "H"`,
    "TypeError", ["s becomes 'Hello'", "IndexError", "ValueError"],
    "Strings are immutable. Build a new one instead: 'H' + s[1:]."],
  ["easy", "raises", PY,
`n = int("3.5")`,
    "ValueError", ["n becomes 3", "n becomes 4", "TypeError"],
    "int() won't parse a decimal string. Use int(float('3.5')) to truncate."],
  ["easy", "raises", JS,
`const x = 1;
x = 2;`,
    "TypeError", ["x becomes 2", "SyntaxError", "ReferenceError"],
    "Reassigning a const binding throws 'TypeError: Assignment to constant variable.'"],
  ["easy", "raises", JS,
`const user = null;
console.log(user.name);`,
    "TypeError", ["It logs undefined", "ReferenceError", "It logs null"],
    "Reading a property of null throws. Optional chaining (user?.name) returns undefined instead."],
  ["medium", "raises", PY,
`def f(n):
    return n * f(n - 1)

print(f(5))`,
    "RecursionError", ["It prints 120", "It prints 0", "ZeroDivisionError"],
    "With no base case, the recursion never stops and hits Python's recursion limit."],
  ["medium", "raises", PY,
`d = {1: "a", 2: "b"}
for k in d:
    d[k + 10] = "c"`,
    "RuntimeError", ["d gets 2 new keys", "KeyError", "It loops forever"],
    "Adding keys while iterating over a dict raises 'dictionary changed size during iteration'. Iterate over list(d) instead."],
  ["medium", "raises", JS,
`console.log(y);
let y = 1;`,
    "ReferenceError", ["It logs undefined", "It logs 1", "TypeError"],
    "let and const are hoisted but stay in the 'temporal dead zone' until their declaration runs."],
  ["medium", "raises", JS,
`function f() {
  return f();
}
f();`,
    "RangeError", ["It returns undefined", "It hangs forever silently", "TypeError"],
    "Infinite recursion throws 'RangeError: Maximum call stack size exceeded'."],
  ["hard", "raises", PY,
`x = 1
def f():
    print(x)
    x = 2

f()`,
    "UnboundLocalError", ["It prints 1", "It prints 2", "SyntaxError"],
    "Because f assigns x, Python treats x as local to all of f, so the print reads it before assignment."],
  ["hard", "raises", PY,
`squares = (n * n for n in range(3))
print(max(squares))
print(min(squares))`,
    "ValueError", ["It prints 4 then 0", "It prints 4 then 4", "StopIteration"],
    "max consumes the generator, so min receives an empty sequence and raises 'min() arg is an empty sequence'."],
  ["hard", "raises", JS,
`const data = JSON.parse("{'a': 1}");
console.log(data.a);`,
    "SyntaxError", ["It logs 1", "It logs undefined", "TypeError"],
    "JSON requires double quotes. JSON.parse throws a SyntaxError on invalid JSON at runtime."],

  // ═════════════ BUG HUNT ═════════════
  ["easy", "bug", PY,
`def total(nums):
    result = 0
    for n in nums:
        result = n
    return result`,
    "It overwrites result each time instead of adding: use result += n",
    ["range() is missing from the loop", "result should start at 1", "The function should return nums"],
    "As written, it returns the last element instead of the sum.",
    "This should return the sum of the list. What's the bug?"],
  ["easy", "bug", PY,
`def is_even(n):
    return n % 2 == 1`,
    "It checks for odd numbers; it should compare to 0",
    ["% should be //", "It needs a loop", "It should return n / 2"],
    "n % 2 == 1 is True for odd numbers.",
    "This should return True for even numbers. What's wrong?"],
  ["easy", "bug", JS,
`function max(arr) {
  let best = 0;
  for (const x of arr) {
    if (x > best) best = x;
  }
  return best;
}`,
    "It returns 0 for all-negative arrays; start best at -Infinity or arr[0]",
    ["for...of can't iterate arrays", "> should be >=", "best should be const"],
    "max([-5, -2]) returns 0, which isn't in the array.",
    "This should return the largest number in the array. What's the bug?"],
  ["easy", "bug", PY,
`def count_to(n):
    for i in range(1, n):
        print(i)`,
    "range(1, n) stops at n − 1; use range(1, n + 1)",
    ["range should start at 0", "print needs parentheses removed", "i should be incremented manually"],
    "The end of range() is exclusive. This is a classic off-by-one error.",
    "This should print 1 through n. What's the bug?"],
  ["easy", "bug", JAVA,
`String input = scanner.nextLine();
if (input == "yes") {
    proceed();
}`,
    "== compares object references; use input.equals(\"yes\")",
    ["Strings must be compared with =", "nextLine() returns a char", "if needs a semicolon"],
    "Two different String objects with the same text are not ==. Use .equals() (or \"yes\".equals(input) to be null-safe).",
    "proceed() is never called even when the user types yes. Why?"],
  ["easy", "bug", CPP,
`int arr[5];
for (int i = 0; i <= 5; i++) {
    arr[i] = i;
}`,
    "i <= 5 writes arr[5], out of bounds; use i < 5",
    ["arr must be initialized with zeros first", "int can't be stored in arrays", "i should start at 1"],
    "Valid indices are 0–4. Writing arr[5] is undefined behavior.",
    "What's the bug in this loop?"],
  ["easy", "bug", PY,
`counts = {}
for word in words:
    counts[word] += 1`,
    "The first occurrence raises KeyError; use counts.get(word, 0) + 1 or collections.Counter",
    ["Dict keys can't be strings", "+= doesn't work on ints", "The loop should use range(len(words))"],
    "You can't increment a key that doesn't exist yet. defaultdict(int) or Counter handles this.",
    "This should count how often each word appears. What's the bug?"],
  ["easy", "bug", JS,
`function isEmpty(arr) {
  return arr === [];
}`,
    "=== compares references, so it is always false; check arr.length === 0",
    ["[] is not valid JavaScript", "It should use == instead", "arr must be converted to a string"],
    "Every [] literal creates a new array object, which is never identical to arr.",
    "isEmpty([]) returns false. Why?"],
  ["medium", "bug", JS,
`let x = 5;
if (x = 10) {
  console.log("x is ten");
}`,
    "= assigns instead of comparing; use === 10",
    ["if needs a semicolon", "let should be var", "console.log is asynchronous"],
    "x = 10 evaluates to 10, which is truthy, so the branch always runs (and x is changed).",
    "Why does this always log 'x is ten'?"],
  ["medium", "bug", PY,
`def search(a, t):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] < t:
            lo = mid
        elif a[mid] > t:
            hi = mid - 1
        else:
            return mid
    return -1`,
    "lo = mid can loop forever; it should be lo = mid + 1",
    ["mid should use / instead of //", "hi should start at len(a)", "The loop condition should be lo < hi - 1"],
    "When lo == mid, the range never shrinks. For example, search([1, 3], 3) spins forever.",
    "This binary search sometimes never returns. Why?"],
  ["medium", "bug", PY,
`def add_user(name, users=[]):
    users.append(name)
    return users`,
    "The default list is shared across calls, so users leak between calls; default to None",
    ["append should be extend", "Default arguments aren't allowed", "It should return name"],
    "Use users=None, then if users is None: users = []. The default is evaluated only once.",
    "Calling add_user('a') and then add_user('b') returns ['a', 'b']. Why?"],
  ["medium", "bug", JS,
`async function saveAll(items) {
  items.forEach(async (item) => {
    await save(item);
  });
  console.log("all saved");
}`,
    "forEach doesn't wait for async callbacks; use for...of with await or Promise.all",
    ["await can't be used in arrow functions", "save must return a number", "console.log must be awaited"],
    "forEach ignores the returned promises, so 'all saved' logs immediately and errors are unhandled.",
    "'all saved' logs before the saves finish. Why?"],
  ["medium", "bug", JAVA,
`int sum = 7, count = 2;
double avg = sum / count;
System.out.println(avg); // prints 3.0`,
    "Integer division happens before conversion; cast first: (double) sum / count",
    ["println can't print doubles", "count must be a long", "avg should be a float"],
    "7 / 2 is evaluated as int (3), then widened to 3.0.",
    "The expected average is 3.5. What's the bug?"],
  ["medium", "bug", PY,
`def remove_evens(nums):
    for n in nums:
        if n % 2 == 0:
            nums.remove(n)
    return nums`,
    "Removing while iterating skips elements; build a new list instead",
    ["% doesn't work on negative numbers", "remove() deletes by index", "It needs a return inside the loop"],
    "remove_evens([2, 4]) returns [4]. Use [n for n in nums if n % 2].",
    "This should remove all even numbers. What's the bug?"],
  ["medium", "bug", JS,
`const scores = [10, 9, 1, 100];
scores.sort();
// expected [1, 9, 10, 100]`,
    "The default sort compares strings; pass (a, b) => a - b",
    ["sort() returns a new array", "Arrays can't contain numbers over 99", "sort needs await"],
    "The result is [1, 10, 100, 9], because the values are compared as text.",
    "Why isn't the array sorted numerically?"],
  ["medium", "bug", CPP,
`int* makeValue() {
    int x = 42;
    return &x;
}`,
    "It returns a pointer to a local variable that is destroyed when the function returns",
    ["int* isn't a valid return type", "x should be unsigned", "It should return *x"],
    "Using the dangling pointer is undefined behavior. Return by value, or allocate with std::make_unique.",
    "What's wrong with this function?"],
  ["medium", "bug", PY,
`grid = [[0] * 3] * 3
grid[0][0] = 1
# expected only the top-left cell to change`,
    "All rows are the same list object; use [[0] * 3 for _ in range(3)]",
    ["Lists can't be nested", "grid[0][0] should be grid[0, 0]", "* doesn't work on lists"],
    "The outer * 3 copies a reference three times, so every row's first cell becomes 1.",
    "Why does the first column of every row change?"],
  ["medium", "bug", JAVA,
`for (String name : names) {
    if (name.isEmpty()) {
        names.remove(name);
    }
}`,
    "Modifying the list during a for-each loop throws ConcurrentModificationException",
    ["isEmpty() doesn't exist on String", "for-each can't be used on lists", "remove() needs an index"],
    "Use names.removeIf(String::isEmpty) or an Iterator's remove().",
    "This crashes at runtime. Why?"],
  ["medium", "bug", PY,
`def fact(n):
    if n == 1:
        return 1
    return n * fact(n - 1)

fact(0)`,
    "The base case misses n = 0, so it recurses forever; use n <= 1",
    ["Multiplication should be addition", "Recursion isn't allowed in Python", "It should return 0 for n == 1"],
    "fact(0) calls fact(−1), fact(−2) and so on, until RecursionError.",
    "fact(0) crashes. Why?"],
  ["medium", "bug", PY,
`try:
    value = int(text)
except:
    value = 0`,
    "The bare except swallows every error (even KeyboardInterrupt); catch ValueError only",
    ["int() never raises", "except needs a finally", "value must be declared first"],
    "Overly broad exception handling hides real bugs. Catch the specific exception you expect.",
    "What is the main problem with this code?"],
  ["medium", "bug", JS,
`async function loadUser(url) {
  const data = fetch(url).json();
  return data.name;
}`,
    "fetch returns a Promise; it should be (await fetch(url)).json(), awaited too",
    ["fetch doesn't exist in JavaScript", "url must be a number", "return can't be used in async functions"],
    "You need two awaits: one for the response and one for parsing the body: const res = await fetch(url); const data = await res.json();",
    "This throws 'json is not a function'. Why?"],
  ["medium", "bug", PY,
`if name is "admin":
    grant_access()`,
    "is checks identity, not equality; use ==",
    ["Strings must be compared with ===", "grant_access needs await", "name must be uppercase"],
    "Two equal strings may be different objects. Python even warns about 'is' with a literal.",
    "Access is sometimes denied even when name is 'admin'. Why?"],
  ["hard", "bug", PY,
`def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        seen[n] = i
        if target - n in seen:
            return [seen[target - n], i]`,
    "It stores n before checking, so an element can pair with itself",
    ["enumerate returns (value, index)", "Dicts can't store ints as keys", "It should return a tuple"],
    "two_sum([3, 5], 6) returns [0, 0]. Check for the complement first, then store n.",
    "This should return indices of two different numbers that sum to target. What's the bug?"],
  ["hard", "bug", JAVA,
`class Point {
    int x, y;
    @Override
    public boolean equals(Object o) {
        return o instanceof Point p && p.x == x && p.y == y;
    }
}
// set.add(new Point(1, 2)); set.contains(new Point(1, 2)) == false`,
    "hashCode() isn't overridden, so equal points land in different hash buckets",
    ["equals must take a Point, not an Object", "instanceof patterns aren't allowed", "Fields must be private"],
    "The equals/hashCode contract says equal objects must have equal hash codes. Override hashCode with Objects.hash(x, y).",
    "Why can't the HashSet find the point?"],
  ["hard", "bug", CPP,
`std::vector<int> v = {0, 1, 0, 2};
for (auto it = v.begin(); it != v.end(); ++it) {
    if (*it == 0) v.erase(it);
}`,
    "erase invalidates the iterator; use it = v.erase(it) without incrementing",
    ["vectors can't hold zeros", "begin() should be front()", "++it should be it++"],
    "After erase, it is invalid, so using it is undefined behavior. The erase-remove idiom is the cleanest fix.",
    "This removal loop can crash or skip elements. Why?"],
  ["hard", "bug", JS,
`var buttons = document.querySelectorAll("button");
for (var i = 0; i < buttons.length; i++) {
  buttons[i].onclick = function () {
    alert("Button " + i);
  };
}`,
    "All handlers share one var i, which equals buttons.length when clicked; use let",
    ["onclick must be an arrow function", "querySelectorAll returns a string", "alert is asynchronous"],
    "let gives each iteration its own binding. Older code used an IIFE to capture i.",
    "Every button alerts the same number. Why?"],
  ["hard", "bug", PY,
`total = 0.0
for price in [0.1, 0.2]:
    total += price
if total == 0.3:
    apply_discount()`,
    "Floating-point rounding makes total 0.30000000000000004; use math.isclose or Decimal",
    ["+= doesn't work on floats", "The list should be a tuple", "apply_discount is called twice"],
    "Never compare floats with ==. For money, use Decimal or integer cents.",
    "apply_discount() never runs. Why?"],
  ["hard", "bug", JAVA,
`Integer a = 1000, b = 1000;
if (a == b) {
    System.out.println("same");
}`,
    "== compares Integer object references; values outside −128..127 aren't cached, so use equals",
    ["Integer can't hold 1000", "println needs a format string", "if requires a boolean variable"],
    "Autoboxing caches only small values, so 100 == 100 is true but 1000 == 1000 is false.",
    "Why doesn't this print 'same'?"],
  ["hard", "bug", CPP,
`for (size_t i = v.size() - 1; i >= 0; --i) {
    std::cout << v[i];
}`,
    "size_t is unsigned, so i >= 0 is always true and i wraps around to a huge value",
    ["cout can't print vector elements", "--i should be i--", "size() returns a signed int"],
    "When i reaches 0 and decrements, it wraps to SIZE_MAX. Use for (size_t i = v.size(); i-- > 0;).",
    "This reverse loop never terminates (and misbehaves on empty vectors). Why?"],
  ["hard", "bug", JAVA,
`int mid = (lo + hi) / 2;`,
    "lo + hi can overflow int for large indices; use lo + (hi - lo) / 2",
    ["Division should use >> only", "mid must be a long always", "hi should be exclusive"],
    "For arrays with over a billion elements, the sum can exceed Integer.MAX_VALUE and go negative.",
    "This binary-search midpoint line has a subtle bug. What is it?"],
  ["hard", "bug", JAVA,
`class Counter {
    private int count = 0;
    public void increment() { count++; }
}
// called from 8 threads, 1000 times each`,
    "count++ isn't atomic, so concurrent updates are lost (race condition)",
    ["private fields can't be modified", "int overflows at 8000", "Threads can't call methods"],
    "count++ is read-modify-write. Use AtomicInteger or synchronized.",
    "The final count is often below 8000. Why?"],
  ["hard", "bug", PY,
`import threading
cache = {}
def get(key):
    if key not in cache:
        cache[key] = expensive(key)
    return cache[key]`,
    "Check-then-set isn't atomic, so concurrent threads may compute the value twice",
    ["Dicts can't be global", "expensive() must be async", "'not in' doesn't work on dicts"],
    "Two threads can both see the key missing. Use a lock, or functools.lru_cache for single-process memoization.",
    "When called from many threads, expensive() sometimes runs twice for the same key. Why?"],
  ["hard", "bug", JS,
`function getTotal(cart) {
  let total;
  for (const item of cart) {
    total += item.price;
  }
  return total;
}`,
    "total starts as undefined, so the result is NaN; initialize it to 0",
    ["for...of can't iterate objects in arrays", "+= only works on strings", "return must be inside the loop"],
    "undefined + number is NaN, and NaN stays NaN after every addition.",
    "getTotal returns NaN. Why?"],
  ["hard", "bug", PY,
`def average(nums):
    return sum(nums) / len(nums)

average([])`,
    "An empty list causes ZeroDivisionError; handle that case explicitly",
    ["sum() can't take a list", "/ should be //", "len() returns a float"],
    "Decide what an empty input should mean (0, None, or raising a clear error) and handle it.",
    "This crashes on one kind of input. Which, and why?"],
];

const LANG_LABEL = { python: 'Python', javascript: 'JavaScript', java: 'Java', cpp: 'C++' };
const KIND_LABEL = { output: 'Output', raises: 'Runtime error', bug: 'Bug hunt' };
const KIND_QUESTION = { output: 'What does this code print?', raises: 'What happens when this code runs?' };

module.exports = ENTRIES.map(([difficulty, kind, language, code, answer, wrong, explanation, question]) => ({
  topic: `${LANG_LABEL[language]} · ${KIND_LABEL[kind]}`,
  kind, difficulty, language, code, answer, wrong, explanation,
  question: question || KIND_QUESTION[kind],
  mono: kind !== 'bug',
}));
