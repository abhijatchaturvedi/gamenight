// Code Detective — "What does this code print?" (answers verified by running the code)
// Entry format: [difficulty, kind, language, code, answer, [3 wrong answers], explanation, question?]

const PY = 'python', JS = 'javascript', JAVA = 'java', CPP = 'cpp';

module.exports = [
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
  // ═════════════ MORE PYTHON · OUTPUT ═════════════
  ["easy", "output", PY,
`print(10 / 4, 10 // 4)`,
    "2.5 2", ["2 2", "2.5 2.5", "2.5 3"],
    "/ is true division and // is floor division."],
  ["easy", "output", PY,
`print("a,b,,c".split(","))`,
    "['a', 'b', '', 'c']", ["['a', 'b', 'c']", "['a,b,,c']", "['a', 'b', None, 'c']"],
    "split with an explicit separator keeps empty strings between consecutive separators."],
  ["easy", "output", PY,
`print("  hi  ".strip() + "!")`,
    "hi!", ["  hi  !", "hi  !", "  hi!"],
    "strip() removes leading and trailing whitespace."],
  ["easy", "output", PY,
`nums = [4, 1, 3]
print(max(nums), min(nums), sum(nums))`,
    "4 1 8", ["4 1 3", "1 4 8", "3 1 8"],
    "Built-in max, min and sum work on any iterable of numbers."],
  ["easy", "output", PY,
`print(list(range(10, 0, -3)))`,
    "[10, 7, 4, 1]", ["[10, 7, 4]", "[10, 7, 4, 1, -2]", "[]"],
    "range(start, stop, step) stops before reaching 0."],
  ["easy", "output", PY,
`print(3 * "-" + ">")`,
    "--->", ["3->", "- - ->", "TypeError"],
    "String repetition binds before concatenation, like multiplication before addition."],
  ["easy", "output", PY,
`print("Python"[1:-1])`,
    "ytho", ["Pytho", "ython", "yth"],
    "Start at index 1 and stop before the last character."],
  ["easy", "output", PY,
`x = 5
x += 3
x *= 2
print(x)`,
    "16", ["13", "11", "10"],
    "(5 + 3) × 2 = 16."],
  ["easy", "output", PY,
`print(len({1, 2, 2, 3, 3, 3}))`,
    "3", ["6", "1", "4"],
    "Sets keep only unique values: {1, 2, 3}."],
  ["medium", "output", PY,
`d = {"a": 1}
print(d.get("b", 0), d.setdefault("c", 5), len(d))`,
    "0 5 2", ["0 5 1", "None 5 2", "0 None 2"],
    "get doesn't insert anything. setdefault inserts 'c' and returns 5, so d has 2 keys."],
  ["medium", "output", PY,
`print(*[1, 2, 3], sep="-")`,
    "1-2-3", ["[1, 2, 3]", "1 2 3", "-1-2-3-"],
    "* unpacks the list into separate arguments, and sep joins them."],
  ["medium", "output", PY,
`a, *b, c = [1, 2, 3, 4, 5]
print(b)`,
    "[2, 3, 4]", ["[2, 3]", "(2, 3, 4)", "2"],
    "Starred assignment collects the middle values into a list."],
  ["medium", "output", PY,
`print([x for x in range(3)] == list(range(3)), [] is [])`,
    "True False", ["True True", "False False", "False True"],
    "== compares contents. 'is' compares identity, and each [] is a new object."],
  ["medium", "output", PY,
`def f(*args, **kwargs):
    print(len(args), sorted(kwargs))

f(1, 2, x=3, a=4)`,
    "2 ['a', 'x']", ["4 []", "2 ['x', 'a']", "2 [3, 4]"],
    "Positional extras go to args and keyword extras to kwargs. sorted() on a dict returns its sorted keys."],
  ["medium", "output", PY,
`print("|{:>5}|{:<3}|{:^5}|".format("ab", "c", "d"))`,
    "|   ab|c  |  d  |", ["|ab   |  c|  d  |", "|ab|c|d|", "|  ab |c  | d   |"],
    "> right-aligns, < left-aligns and ^ centers within the given width."],
  ["medium", "output", PY,
`x = [1, 2, 3]
x.extend([4])
x.append([5])
print(len(x))`,
    "5", ["6", "4", "3"],
    "extend adds each item. append adds the list [5] as a single element."],
  ["medium", "output", PY,
`print(sorted([3, 1, 2], key=lambda n: -n))`,
    "[3, 2, 1]", ["[1, 2, 3]", "[-3, -2, -1]", "[3, 1, 2]"],
    "The key is used for ordering, but the original values are returned."],
  ["medium", "output", PY,
`from collections import Counter
print(Counter("mississippi").most_common(2))`,
    "[('i', 4), ('s', 4)]", ["[('s', 4), ('i', 4)]", "[('m', 1), ('p', 2)]", "[('i', 4), ('p', 2)]"],
    "Both appear 4 times. Ties keep first-seen order, and 'i' appears before the first 's'."],
  ["medium", "output", PY,
`s = "hello"
print(s.find("z"), s.count("l"), s.replace("l", "L", 1))`,
    "-1 2 heLlo", ["ValueError", "-1 2 heLLo", "None 2 heLlo"],
    "find returns −1 when absent (index would raise). The third argument limits replacements to 1."],
  ["hard", "output", PY,
`class P:
    def __init__(self, x):
        self.x = x
    def __eq__(self, other):
        return self.x == other.x

print(P(1) == P(1), P(1) is P(1), P(1) in [P(1)])`,
    "True False True", ["False False False", "True False False", "True True True"],
    "== uses __eq__, 'is' checks identity, and 'in' uses ==."],
  ["hard", "output", PY,
`def gen():
    yield 1
    return 2

g = gen()
print(list(g), list(g))`,
    "[1] []", ["[1, 2] []", "[1] [1]", "[1, 2] [1, 2]"],
    "A generator's return value isn't yielded, and an exhausted generator produces nothing."],
  ["hard", "output", PY,
`x = 0
def outer():
    x = 1
    def inner():
        global x
        x = 2
    inner()
    return x

print(outer(), x)`,
    "1 2", ["2 2", "1 0", "2 0"],
    "global x refers to the module-level x, not outer's local x."],
  ["hard", "output", PY,
`a = [1, 2, 3]
b = a
a = a + [4]
print(b)`,
    "[1, 2, 3]", ["[1, 2, 3, 4]", "[4]", "None"],
    "a + [4] builds a new list and rebinds a. a += [4] would have mutated the shared list."],
  ["hard", "output", PY,
`a = [1, 2, 3]
b = a
a += [4]
print(b)`,
    "[1, 2, 3, 4]", ["[1, 2, 3]", "[4]", "TypeError"],
    "For lists, += extends in place, so b sees the change."],
  ["hard", "output", PY,
`print(sorted(["b", "A", "a", "B"], key=str.lower))`,
    "['A', 'a', 'b', 'B']", ["['A', 'B', 'a', 'b']", "['a', 'A', 'b', 'B']", "['a', 'b', 'A', 'B']"],
    "The sort is case-insensitive and stable, so 'A' stays before 'a' and 'b' before 'B'."],
  ["hard", "output", PY,
`x = 10
f = lambda: x
x = 20
print(f())`,
    "20", ["10", "None", "NameError"],
    "The lambda looks up x when it is called, not when it is defined."],
  ["hard", "output", PY,
`print(True + True, True * 10, sum([True, False, True]))`,
    "2 10 2", ["True True True", "2 True 2", "TypeError"],
    "bool is a subclass of int: True == 1 and False == 0."],
  ["hard", "output", PY,
`for i in range(3):
    pass
else:
    print("done", i)`,
    "done 2", ["Nothing is printed", "done 3", "SyntaxError"],
    "A for loop's else runs when the loop wasn't broken. i keeps its last value."],

  // ═════════════ MORE JAVASCRIPT · OUTPUT ═════════════
  ["easy", "output", JS,
`console.log([1, 2, 3].map((x) => x * 2).join("-"));`,
    "2-4-6", ["1-2-3", "246", "2,4,6"],
    "map transforms each element, and join uses the given separator."],
  ["easy", "output", JS,
`console.log([1, 2, 3, 4].filter((x) => x % 2 === 0).length);`,
    "2", ["4", "1", "0"],
    "filter keeps 2 and 4."],
  ["easy", "output", JS,
`console.log("hello".slice(-3), "hello".indexOf("z"));`,
    "llo -1", ["hel -1", "llo undefined", "lo -1"],
    "A negative slice index counts from the end. indexOf returns −1 when absent."],
  ["easy", "output", JS,
`console.log(typeof [], Array.isArray([]));`,
    "object true", ["array true", "object false", "array false"],
    "Arrays are objects. Use Array.isArray to check for them."],
  ["easy", "output", JS,
`console.log(10 % 3, 2 ** 3, Math.floor(-1.5));`,
    "1 8 -2", ["1 6 -1", "1 8 -1", "3 8 -2"],
    "Math.floor rounds toward negative infinity."],
  ["easy", "output", JS,
`let s = "";
for (const ch of "abc") s = ch + s;
console.log(s);`,
    "cba", ["abc", "a", "c"],
    "Each character is prepended, which reverses the string."],
  ["medium", "output", JS,
`console.log([..."hello"].reverse().join("") === "olleh");`,
    "true", ["false", "olleh", "undefined"],
    "Spread turns the string into an array of characters."],
  ["medium", "output", JS,
`const o = { a: 1, b: 2 };
console.log(Object.keys(o).length, "a" in o, o.c);`,
    "2 true undefined", ["2 true null", "3 false undefined", "2 false undefined"],
    "Reading a missing property gives undefined rather than throwing."],
  ["medium", "output", JS,
`console.log([0, 1, 2].findIndex((x) => x > 5), [0, 1, 2].find((x) => x > 0));`,
    "-1 1", ["undefined 1", "-1 undefined", "null 1"],
    "findIndex returns −1 when nothing matches. find returns the first match."],
  ["medium", "output", JS,
`console.log(parseInt("42px"), Number("42px"));`,
    "42 NaN", ["NaN NaN", "42 42", "NaN 42"],
    "parseInt reads leading digits. Number requires the whole string to be numeric."],
  ["medium", "output", JS,
`const arr = [5, 1, 4];
const sorted = arr.sort();
console.log(sorted === arr, arr.join(""));`,
    "true 145", ["false 145", "true 514", "false 514"],
    "sort mutates in place and returns the same array. toSorted() returns a copy."],
  ["medium", "output", JS,
`console.log([1, [2, [3, [4]]]].flat(2).length);`,
    "4", ["2", "3", "1"],
    "flat(2) flattens two levels, giving [1, 2, 3, [4]]."],
  ["medium", "output", JS,
`const m = new Map([["a", 1]]);
m.set("a", 2).set("b", 3);
console.log(m.size, m.get("a"));`,
    "2 2", ["3 1", "2 1", "3 2"],
    "set overwrites existing keys and returns the map, so calls can be chained."],
  ["medium", "output", JS,
`console.log(null == undefined, null === undefined, NaN == NaN);`,
    "true false false", ["true true false", "false false true", "true false true"],
    "null and undefined are loosely equal only to each other. NaN is never equal to anything."],
  ["medium", "output", JS,
`function f(a, b = a * 2) {
  return a + b;
}
console.log(f(3), f(3, 1));`,
    "9 4", ["6 4", "9 9", "NaN 4"],
    "Default parameters can refer to earlier parameters."],
  ["medium", "output", JS,
`const { length } = "hello";
const [first, , third] = [1, 2, 3];
console.log(length, first, third);`,
    "5 1 3", ["undefined 1 2", "5 1 2", "5 2 3"],
    "Strings have a length property, and empty slots skip array elements."],
  ["hard", "output", JS,
`const obj = {
  name: "o",
  arrow: () => typeof this,
  regular() { return typeof this; },
};
console.log(obj.arrow(), obj.regular());`,
    "object object", ["undefined object", "object undefined", "string object"],
    "In a CommonJS module, an arrow function's 'this' is module.exports, which is an object. regular() gets obj."],
  ["hard", "output", JS,
`setTimeout(() => console.log("timeout"), 0);
queueMicrotask(() => console.log("micro"));
process.nextTick(() => console.log("tick"));
console.log("sync");`,
    "sync\ntick\nmicro\ntimeout", ["sync\nmicro\ntick\ntimeout", "tick\nsync\nmicro\ntimeout", "sync\ntimeout\ntick\nmicro"],
    "In Node, the nextTick queue runs before promise microtasks, and both run before timers."],
  ["hard", "output", JS,
`const a = [1, 2, 3];
for (const i in a) console.log(typeof i);`,
    "string\nstring\nstring", ["number\nnumber\nnumber", "1\n2\n3", "object\nobject\nobject"],
    "for...in iterates property keys, and array keys are strings. Use for...of for values."],
  ["hard", "output", JS,
`console.log([10, 1, 2].sort((a, b) => a > b).join(","));`,
    "10,1,2", ["1,2,10", "10,2,1", "2,1,10"],
    "The comparator returns a boolean, not a negative, zero or positive number, so the sort is unreliable. Here it leaves the array unchanged."],
  ["hard", "output", JS,
`async function f() {
  return 1;
}
const r = f();
console.log(r instanceof Promise, typeof r.then);`,
    "true function", ["false undefined", "true undefined", "false function"],
    "An async function always returns a Promise, even for a plain value."],
  ["hard", "output", JS,
`let count = 0;
const inc = () => count++;
inc(); inc();
console.log(inc(), count);`,
    "2 3", ["3 3", "2 2", "3 2"],
    "Postfix ++ returns the old value, then increments."],
  ["hard", "output", JS,
`console.log(0.1 * 3, (0.1 * 3).toFixed(2));`,
    "0.30000000000000004 0.30", ["0.3 0.30", "0.30000000000000004 0.3", "0.3 0.3"],
    "toFixed returns a rounded string with exactly 2 decimals."],
];
