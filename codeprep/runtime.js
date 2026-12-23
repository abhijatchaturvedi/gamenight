// Code Detective — "What happens when this code runs?" (verified by running the code)
// Entry format: [difficulty, kind, language, code, answer, [3 wrong answers], explanation, question?]

const PY = 'python', JS = 'javascript', JAVA = 'java', CPP = 'cpp';

module.exports = [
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
    "UnboundLocalError", ["It prints 1, then sets x to 2", "NameError: x is not defined", "SyntaxError"],
    "Because f assigns x, Python treats x as local to all of f, so the print reads it before assignment."],
  ["hard", "raises", PY,
`squares = (n * n for n in range(3))
print(max(squares))
print(min(squares))`,
    "ValueError", ["It prints 4 then 0", "It prints 4 then 4", "StopIteration"],
    "max consumes the generator, so min receives nothing and raises ValueError (empty iterable)."],
  ["hard", "raises", JS,
`const data = JSON.parse("{'a': 1}");
console.log(data.a);`,
    "SyntaxError", ["It logs 1", "It logs undefined", "TypeError"],
    "JSON requires double quotes. JSON.parse throws a SyntaxError on invalid JSON at runtime."],
  // ═════════════ MORE PYTHON · RUNTIME ═════════════
  ["easy", "raises", PY,
`name = "Ada"
print(nmae)`,
    "NameError", ["It prints Ada", "AttributeError", "SyntaxError"],
    "A misspelled variable name isn't defined anywhere."],
  ["easy", "raises", PY,
`print(10 / 0)`,
    "ZeroDivisionError", ["It prints inf", "FloatingPointError", "It prints nan"],
    "Python raises on division by zero instead of returning infinity."],
  ["easy", "raises", PY,
`nums = [1, 2]
nums.push(3)`,
    "AttributeError", ["nums becomes [1, 2, 3]", "TypeError", "NameError"],
    "Python lists use append(), not push()."],
  ["easy", "raises", PY,
`print(len(5))`,
    "TypeError", ["It prints 1", "It prints 0", "ValueError"],
    "Integers have no length."],
  ["easy", "raises", PY,
`n = int("abc")`,
    "ValueError", ["n becomes 0", "TypeError", "n becomes None"],
    "The string is the right type but not a valid number."],
  ["easy", "raises", PY,
`s = {1, 2}
s.remove(3)`,
    "KeyError", ["Nothing happens", "ValueError", "IndexError"],
    "set.remove raises KeyError for a missing value. set.discard doesn't."],
  ["easy", "raises", PY,
`a = [1, 2]
a.remove(3)`,
    "ValueError", ["Nothing happens", "KeyError", "IndexError"],
    "list.remove raises ValueError when the value isn't in the list."],
  ["easy", "raises", PY,
`stack = []
stack.pop()`,
    "IndexError", ["It returns None", "KeyError", "ValueError"],
    "Popping from an empty list raises IndexError."],
  ["easy", "raises", PY,
`point = (1, 2)
point[0] = 5`,
    "TypeError", ["point becomes (5, 2)", "IndexError", "AttributeError"],
    "Tuples are immutable."],
  ["easy", "raises", PY,
`word = "abc"
word.append("d")`,
    "AttributeError", ["word becomes 'abcd'", "TypeError", "IndexError"],
    "Strings have no append method. Build a new string instead."],
  ["easy", "raises", PY,
`print([1, 2, 3][5:])`,
    "It prints []", ["IndexError", "It prints None", "ValueError"],
    "Slicing never raises for out-of-range bounds. It just returns what's available."],
  ["easy", "raises", PY,
`d = {}
print(d.get("x"))`,
    "It prints None", ["KeyError", "It prints 0", "AttributeError"],
    "get returns None (or a given default) instead of raising."],
  ["easy", "raises", PY,
`print(3 + "4")`,
    "TypeError", ["It prints 7", "It prints 34", "ValueError"],
    "Python never converts between str and int implicitly."],
  ["easy", "raises", PY,
`print(5 % 0)`,
    "ZeroDivisionError", ["It prints 5", "It prints nan", "ArithmeticError"],
    "Modulo by zero is also a division by zero."],
  ["easy", "raises", PY,
`assert 1 + 1 == 3, "math is broken"`,
    "AssertionError", ["Nothing happens", "ValueError", "It prints math is broken"],
    "A failing assert raises AssertionError with the message (unless Python runs with -O)."],
  ["easy", "raises", PY,
`import numpyy`,
    "ModuleNotFoundError", ["ImportError: cannot import name", "AttributeError", "Nothing happens"],
    "A misspelled module can't be found. ModuleNotFoundError is a subclass of ImportError."],
  ["easy", "raises", PY,
`print("abc"[3])`,
    "IndexError", ["It prints an empty string", "It prints c", "KeyError"],
    "Valid indices are 0–2. Slicing would be forgiving, but indexing isn't."],
  ["easy", "raises", PY,
`d = {}
print(d.pop("x", 0))`,
    "It prints 0", ["KeyError", "It prints None", "TypeError"],
    "pop with a default returns that default when the key is missing."],
  ["medium", "raises", PY,
`a, b = [1, 2, 3]`,
    "ValueError", ["a = 1, b = [2, 3]", "a = 1, b = 2", "TypeError"],
    "There are too many values to unpack. Use a, *b = ... to collect the rest."],
  ["medium", "raises", PY,
`a, b = 5`,
    "TypeError", ["a = 5, b = 5", "ValueError", "a = 5, b = None"],
    "An int is not iterable, so it can't be unpacked at all."],
  ["medium", "raises", PY,
`cache = {[1, 2]: "pair"}`,
    "TypeError", ["It works fine", "KeyError", "ValueError"],
    "Lists are unhashable. Use a tuple (1, 2) as the key."],
  ["medium", "raises", PY,
`def area(w, h):
    return w * h

print(area(3))`,
    "TypeError", ["It prints 0", "It prints 3", "ValueError"],
    "A required positional argument is missing."],
  ["medium", "raises", PY,
`result = [3, 1, 2].sort()
print(result[0])`,
    "TypeError", ["It prints 1", "It prints 3", "IndexError"],
    "sort() returns None, and None isn't subscriptable."],
  ["medium", "raises", PY,
`value = None
print(value.upper())`,
    "AttributeError", ["It prints NONE", "TypeError", "It prints None"],
    "NoneType has no upper method."],
  ["medium", "raises", PY,
`it = iter([1])
next(it)
next(it)`,
    "StopIteration", ["It returns None", "IndexError", "It returns 1 again"],
    "An exhausted iterator raises StopIteration."],
  ["medium", "raises", PY,
`print(next(iter([]), "empty"))`,
    "It prints empty", ["StopIteration", "It prints None", "IndexError"],
    "next() with a default returns it instead of raising."],
  ["medium", "raises", PY,
`print(sorted([3, "a", 1]))`,
    "TypeError", ["It prints [1, 3, 'a']", "It prints ['a', 1, 3]", "ValueError"],
    "Python 3 can't compare str with int."],
  ["medium", "raises", PY,
`s = {1, 2, 3}
for x in s:
    s.add(x * 10)`,
    "RuntimeError", ["s gets 3 new items", "It loops forever", "KeyError"],
    "Changing a set's size while iterating over it raises 'Set changed size during iteration'."],
  ["medium", "raises", PY,
`a = []
a[0] = 1`,
    "IndexError", ["a becomes [1]", "KeyError", "TypeError"],
    "You can't assign to an index that doesn't exist yet. Use append."],
  ["medium", "raises", PY,
`a = [10, 20]
print(a[1.0])`,
    "TypeError", ["It prints 20", "IndexError", "ValueError"],
    "List indices must be integers or slices, not floats."],
  ["medium", "raises", PY,
`print("-".join([1, 2, 3]))`,
    "TypeError", ["It prints 1-2-3", "It prints [1, 2, 3]", "ValueError"],
    "join needs strings. Use '-'.join(map(str, nums))."],
  ["medium", "raises", PY,
`for i in range("5"):
    print(i)`,
    "TypeError", ["It prints 0 to 4", "ValueError", "It prints nothing"],
    "range needs an int, so convert with int() first."],
  ["medium", "raises", PY,
`print("ab" * 2.0)`,
    "TypeError", ["It prints abab", "ValueError", "It prints ab2.0"],
    "Sequences can only be repeated by an int."],
  ["medium", "raises", PY,
`print(float(10 ** 400))`,
    "OverflowError", ["It prints inf", "MemoryError", "ValueError"],
    "Python ints are unbounded, but floats max out around 1.8e308."],
  ["medium", "raises", PY,
`import math
print(math.sqrt(-1))`,
    "ValueError", ["It prints nan", "It prints 1j", "TypeError"],
    "This is a math domain error. Use cmath.sqrt for complex results."],
  ["medium", "raises", PY,
`print("Hi {name}".format(nme="Ada"))`,
    "KeyError", ["It prints Hi Ada", "It prints Hi {name}", "NameError"],
    "The placeholder {name} has no matching keyword argument."],
  ["medium", "raises", PY,
`x = [1, 2, 3]
del x[5:]
print(x)`,
    "It prints [1, 2, 3]", ["IndexError", "It prints []", "It prints [1, 2, 3, None]"],
    "Deleting an out-of-range slice is a harmless no-op."],
  ["medium", "raises", PY,
`class User:
    def __init__(self):
        self.name = "anon"

u = User("Ada")`,
    "TypeError", ["u.name becomes 'Ada'", "AttributeError", "u.name stays 'anon'"],
    "__init__ accepts only self, but an extra argument was passed."],
  ["medium", "raises", PY,
`class Greeter:
    def hello():
        return "hi"

print(Greeter().hello())`,
    "TypeError", ["It prints hi", "AttributeError", "NameError"],
    "The instance is passed as the first argument, but hello takes none. Add self."],
  ["medium", "raises", PY,
`class Vault:
    def __init__(self):
        self.__code = 1234

print(Vault().__code)`,
    "AttributeError", ["It prints 1234", "PermissionError", "NameError"],
    "Double-underscore names are mangled to _Vault__code."],
  ["medium", "raises", PY,
`class Vault:
    def __init__(self):
        self.__code = 1234

print(Vault()._Vault__code)`,
    "It prints 1234", ["AttributeError", "PermissionError", "It prints None"],
    "Name mangling is a naming convention, not real privacy."],
  ["medium", "raises", PY,
`greet()

def greet():
    print("hi")`,
    "NameError", ["It prints hi", "SyntaxError", "TypeError"],
    "Code runs top to bottom, so greet doesn't exist yet when it is called."],
  ["medium", "raises", PY,
`print(int("  42  ") - 39)`,
    "It prints 3", ["ValueError", "TypeError", "It prints 42"],
    "int() ignores surrounding whitespace."],
  ["medium", "raises", PY,
`print(int("4 2"))`,
    "ValueError", ["It prints 42", "It prints 4", "TypeError"],
    "Whitespace is allowed around the number, but not inside it."],
  ["medium", "raises", PY,
`print(max())`,
    "TypeError", ["It prints None", "ValueError", "It prints 0"],
    "max needs at least one argument."],
  ["medium", "raises", PY,
`d = {"name": "Ada"}
print(d.name)`,
    "AttributeError", ["It prints Ada", "KeyError", "NameError"],
    "Dict keys aren't attributes. Use d['name']."],
  ["medium", "raises", PY,
`print({1, 2} - [1])`,
    "TypeError", ["It prints {2}", "It prints set()", "ValueError"],
    "The - operator needs two sets. set.difference([1]) would accept a list."],
  ["medium", "raises", PY,
`d = {"a": 1}
d.pop("b")`,
    "KeyError", ["It returns None", "Nothing happens", "IndexError"],
    "pop without a default raises for missing keys."],
  ["medium", "raises", PY,
`print(sorted([3, None, 1]))`,
    "TypeError", ["It prints [None, 1, 3]", "It prints [1, 3, None]", "ValueError"],
    "None can't be compared with int."],
  ["medium", "raises", PY,
`print({1, 2}[0])`,
    "TypeError", ["It prints 1", "IndexError", "KeyError"],
    "Sets are unordered and don't support indexing."],
  ["medium", "raises", PY,
`print("abc".index("z"))`,
    "ValueError", ["It prints -1", "It prints None", "IndexError"],
    "index raises when the substring is absent. find returns −1."],
  ["medium", "raises", PY,
`(3, 1, 2).sort()`,
    "AttributeError", ["It returns (1, 2, 3)", "TypeError", "Nothing happens"],
    "Tuples have no sort method. Use sorted(t)."],
  ["hard", "raises", PY,
`def g():
    next(iter([]))
    yield 1

print(list(g()))`,
    "RuntimeError", ["It prints []", "StopIteration", "It prints [1]"],
    "Since Python 3.7 (PEP 479), a StopIteration escaping a generator becomes RuntimeError."],
  ["hard", "raises", PY,
`from dataclasses import dataclass

@dataclass(frozen=True)
class Point:
    x: int

p = Point(1)
p.x = 2`,
    "FrozenInstanceError", ["p.x becomes 2", "TypeError", "It is silently ignored"],
    "Frozen dataclasses block attribute assignment by raising dataclasses.FrozenInstanceError."],
  ["hard", "raises", PY,
`count = 0
def hit():
    count += 1

hit()`,
    "UnboundLocalError", ["count becomes 1", "NameError", "It does nothing"],
    "+= assigns, which makes count local to hit. Add 'global count'."],
  ["hard", "raises", PY,
`print(sum(["a", "b"], ""))`,
    "TypeError", ["It prints ab", "It prints a b", "ValueError"],
    "sum refuses to add strings and suggests ''.join(seq)."],
  ["hard", "raises", PY,
`a = [1, 2, 3]
print(a[-4:])`,
    "It prints [1, 2, 3]", ["IndexError", "It prints []", "It prints [3, 1, 2, 3]"],
    "Out-of-range slice bounds are clamped to the list."],
  ["hard", "raises", PY,
`class Temp:
    @property
    def celsius(self):
        return self.celsius

print(Temp().celsius)`,
    "RecursionError", ["It prints None", "AttributeError", "It prints 0"],
    "The property reads itself forever. Store the value in a differently named attribute like self._celsius."],
  ["hard", "raises", PY,
`import json
print(json.dumps({1, 2}))`,
    "TypeError", ["It prints [1, 2]", "It prints {1, 2}", "ValueError"],
    "JSON has no set type. Convert it to a list first."],
  ["hard", "raises", PY,
`import json
print(json.loads("{'a': 1}"))`,
    "JSONDecodeError", ["It prints {'a': 1}", "SyntaxError", "KeyError"],
    "JSON requires double-quoted strings."],
  ["hard", "raises", PY,
`d = {"a": 1}
for k in list(d):
    d[k * 2] = 2
print(len(d))`,
    "It prints 2", ["RuntimeError", "It prints 1", "KeyError"],
    "Iterating over a copy of the keys makes adding keys safe."],
  ["hard", "raises", PY,
`sum = 0
print(sum([1, 2]))`,
    "TypeError", ["It prints 3", "It prints 0", "NameError"],
    "The name sum now refers to the int 0, which shadows the built-in, so it can't be called."],
  ["hard", "raises", PY,
`list = [1, 2]
print(list("ab"))`,
    "TypeError", ["It prints ['a', 'b']", "NameError", "It prints [1, 2]"],
    "Shadowing the built-in list makes it a list object, which isn't callable."],
  ["hard", "raises", PY,
`for k, v in {"a": 1}:
    print(k, v)`,
    "ValueError", ["It prints a 1", "TypeError", "KeyError"],
    "Iterating a dict gives keys. Unpacking the 1-character key 'a' into two names fails. Use .items()."],
  ["hard", "raises", PY,
`print(f"{3.14159:.2d}")`,
    "ValueError", ["It prints 3.14", "It prints 3", "TypeError"],
    "The 'd' format code is for integers. Use .2f for floats."],
  ["hard", "raises", PY,
`print(f"{3.14159:.2f}")`,
    "It prints 3.14", ["ValueError", "It prints 3.15", "It prints 3.14159"],
    ".2f rounds to two decimal places."],
  ["hard", "raises", PY,
`print((n for n in range(3))[0])`,
    "TypeError", ["It prints 0", "IndexError", "StopIteration"],
    "Generators can't be indexed. Use next() or itertools.islice."],
  ["hard", "raises", PY,
`print(1 in range(10 ** 18))`,
    "It prints True", ["MemoryError", "OverflowError", "It takes minutes and then prints True"],
    "range membership for ints is computed arithmetically in O(1). No list is built."],
  ["hard", "raises", PY,
`print("%d items" % "5")`,
    "TypeError", ["It prints 5 items", "ValueError", "It prints %d items"],
    "%d needs a number, not a string."],
  ["hard", "raises", PY,
`import math
print(math.squareroot(16))`,
    "AttributeError", ["It prints 4.0", "NameError", "ImportError"],
    "The function is math.sqrt."],
  ["hard", "raises", PY,
`squares = [i * i for i in range(3)]
print(i)`,
    "NameError", ["It prints 2", "It prints 4", "It prints 3"],
    "In Python 3, comprehension variables don't leak into the enclosing scope."],
  ["hard", "raises", PY,
`class Base:
    def __init__(self, name):
        self.name = name

class Child(Base):
    def __init__(self):
        super().__init__()

Child()`,
    "TypeError", ["name becomes None", "AttributeError", "It works fine"],
    "Base.__init__ requires name, but super().__init__() passes nothing."],
  ["hard", "raises", PY,
`e = "before"
try:
    1 / 0
except ZeroDivisionError as e:
    pass
print(e)`,
    "NameError", ["It prints before", "It prints division by zero", "ZeroDivisionError"],
    "Python deletes the 'as' name at the end of the except block, even if it existed before."],

  // ═════════════ MORE JAVASCRIPT · RUNTIME ═════════════
  ["easy", "raises", JS,
`console.log(totl);`,
    "ReferenceError", ["It logs undefined", "TypeError", "It logs null"],
    "Reading an undeclared variable throws."],
  ["easy", "raises", JS,
`const count = 5;
count();`,
    "TypeError", ["It returns 5", "ReferenceError", "SyntaxError"],
    "'count is not a function'."],
  ["easy", "raises", JS,
`let items;
console.log(items.length);`,
    "TypeError", ["It logs 0", "It logs undefined", "ReferenceError"],
    "items is declared but undefined, and undefined has no properties."],
  ["easy", "raises", JS,
`const a = [1, 2];
console.log(a[5]);`,
    "It logs undefined", ["RangeError: index out of range", "TypeError", "It logs null"],
    "Out-of-range reads return undefined instead of throwing."],
  ["easy", "raises", JS,
`console.log(1 / 0);`,
    "It logs Infinity", ["RangeError: division by zero", "It logs NaN", "It logs 0"],
    "Dividing a number by zero gives Infinity in JavaScript."],
  ["easy", "raises", JS,
`console.log(parseInt("abc"));`,
    "It logs NaN", ["SyntaxError", "It logs 0", "TypeError"],
    "Failed numeric parses return NaN instead of throwing."],
  ["easy", "raises", JS,
`const word = "abc";
word.push("d");`,
    "TypeError", ["word becomes 'abcd'", "ReferenceError", "It does nothing"],
    "'word.push is not a function', because strings don't have push."],
  ["easy", "raises", JS,
`const o = {};
console.log(o.missing);`,
    "It logs undefined", ["ReferenceError", "TypeError", "It logs null"],
    "Missing properties are undefined. Going one level deeper (o.missing.x) would throw."],
  ["medium", "raises", JS,
`class Animal {}
const a = Animal();`,
    "TypeError", ["a is an Animal", "a is undefined", "ReferenceError"],
    "Class constructors must be called with new."],
  ["medium", "raises", JS,
`const b = new Bird();
class Bird {}`,
    "ReferenceError", ["b is a Bird", "TypeError", "b is undefined"],
    "Class declarations are in the temporal dead zone until they are evaluated."],
  ["medium", "raises", JS,
`const Make = () => {};
const m = new Make();`,
    "TypeError", ["m is an empty object", "m is undefined", "SyntaxError"],
    "Arrow functions can't be used as constructors."],
  ["medium", "raises", JS,
`const slots = new Array(-1);`,
    "RangeError", ["slots is []", "TypeError", "slots has 1 element"],
    "'Invalid array length'."],
  ["medium", "raises", JS,
`console.log("ab".repeat(-1));`,
    "RangeError", ["It logs an empty string", "TypeError", "It logs ba"],
    "repeat's count must be zero or positive."],
  ["medium", "raises", JS,
`console.log((1.5).toFixed(101));`,
    "RangeError", ["It logs 1.5", "TypeError", "It logs 2"],
    "toFixed accepts 0–100 digits."],
  ["medium", "raises", JS,
`console.log(decodeURIComponent("%"));`,
    "URIError", ["It logs %", "SyntaxError", "It logs an empty string"],
    "'%' must be followed by two hex digits."],
  ["medium", "raises", JS,
`const re = new RegExp("[");`,
    "SyntaxError", ["re matches '['", "TypeError", "RangeError"],
    "The regex source has an unterminated character class. Escape it as '\\\\['."],
  ["medium", "raises", JS,
`const node = {};
node.self = node;
console.log(JSON.stringify(node));`,
    "TypeError", ["It logs {}", "RangeError", "It logs [Circular]"],
    "JSON can't represent cycles ('Converting circular structure to JSON')."],
  ["medium", "raises", JS,
`const { name } = null;`,
    "TypeError", ["name is undefined", "ReferenceError", "name is null"],
    "You can't destructure null or undefined."],
  ["medium", "raises", JS,
`const [first] = {};`,
    "TypeError", ["first is undefined", "ReferenceError", "first is {}"],
    "Array destructuring needs an iterable, and plain objects aren't iterable."],
  ["medium", "raises", JS,
`console.log(1n + 1);`,
    "TypeError", ["It logs 2", "It logs 2n", "RangeError"],
    "BigInt and Number can't be mixed. Convert one side explicitly."],
  ["medium", "raises", JS,
`const user = {};
console.log(user?.profile?.email);`,
    "It logs undefined", ["TypeError", "ReferenceError", "It logs null"],
    "Optional chaining stops at the first null or undefined."],
  ["medium", "raises", JS,
`const config = Object.freeze({ port: 3 });
config.port = 5;
console.log(config.port);`,
    "It logs 3", ["TypeError", "It logs 5", "ReferenceError"],
    "In sloppy mode, writes to a frozen object are silently ignored."],
  ["medium", "raises", JS,
`"use strict";
const config = Object.freeze({ port: 3 });
config.port = 5;`,
    "TypeError", ["config.port becomes 5", "It is silently ignored", "SyntaxError"],
    "Strict mode turns the silent failure into a TypeError."],
  ["medium", "raises", JS,
`"use strict";
total = 5;`,
    "ReferenceError", ["total becomes a global", "TypeError", "SyntaxError"],
    "Strict mode forbids assigning to undeclared variables."],
  ["medium", "raises", JS,
`total = 5;
console.log(total);`,
    "It logs 5", ["ReferenceError", "It logs undefined", "TypeError"],
    "Without strict mode, the assignment silently creates a global, which is a classic bug source."],
  ["hard", "raises", JS,
`class Counter {
  constructor() { this.n = 1; }
  get() { return this.n; }
}
const read = new Counter().get;
console.log(read());`,
    "TypeError", ["It logs 1", "It logs undefined", "ReferenceError"],
    "The detached method has this === undefined (class bodies are strict), so this.n throws. Bind it or use an arrow function."],
  ["hard", "raises", JS,
`console.log("id-" + Symbol("x"));`,
    "TypeError", ["It logs id-Symbol(x)", "It logs id-x", "SyntaxError"],
    "Symbols refuse implicit string conversion. Use String(sym) or sym.toString()."],
  ["hard", "raises", JS,
`console.log("" + {});`,
    "It logs [object Object]", ["TypeError", "It logs {}", "It logs an empty string"],
    "Plain objects convert to the string '[object Object]'."],
  ["hard", "raises", JS,
`class Temp {
  get c() { return 1; }
}
const t = new Temp();
t.c = 2;
console.log(t.c);`,
    "It logs 1", ["TypeError", "It logs 2", "ReferenceError"],
    "Class bodies are strict, but this assignment is in sloppy top-level code, so the write to a getter-only property is silently ignored. Under 'use strict' it would throw a TypeError."],
  ["hard", "raises", JS,
`console.log(BigInt(1.5));`,
    "RangeError", ["It logs 1n", "It logs 2n", "TypeError"],
    "Only integer Numbers can be converted to BigInt."],
  ["hard", "raises", JS,
`const s = new Set();
s.add(1).add(2).push(3);`,
    "TypeError", ["s has 3 items", "RangeError", "It does nothing"],
    "add returns the set, so chaining works, but sets have no push."],
  ["hard", "raises", JS,
`console.log(([] + []).length);`,
    "It logs 0", ["TypeError", "It logs 2", "It logs NaN"],
    "Both arrays become empty strings, so the result is ''."],
  ["hard", "raises", JS,
`const scores = { a: 1, b: 2 };
console.log(scores.map((x) => x * 2));`,
    "TypeError", ["It logs { a: 2, b: 4 }", "It logs [2, 4]", "It logs undefined"],
    "Objects have no map. Use Object.entries(scores).map(...)."],
  ["hard", "raises", JS,
`if (true) {
  let t = 1;
}
console.log(t);`,
    "ReferenceError", ["It logs 1", "It logs undefined", "TypeError"],
    "let is block-scoped, so t doesn't exist outside the block."],
  ["hard", "raises", JS,
`if (true) {
  var t = 1;
}
console.log(t);`,
    "It logs 1", ["ReferenceError", "It logs undefined", "TypeError"],
    "var is function-scoped and ignores block boundaries."],
  ["hard", "raises", JS,
`console.log("stressed".reverse());`,
    "TypeError", ["It logs desserts", "It logs stressed", "ReferenceError"],
    "Strings have no reverse. Use [...s].reverse().join('')."],
  ["hard", "raises", JS,
`const a = [1, 2, 3];
delete a[1];
console.log(a.length);`,
    "It logs 3", ["It logs 2", "TypeError", "SyntaxError"],
    "delete leaves a hole and doesn't change length. Use splice."],
  ["hard", "raises", JS,
`const f = new Function("return {");`,
    "SyntaxError", ["f returns {}", "TypeError", "ReferenceError"],
    "The Function constructor parses its body at runtime, and this body is invalid."],
  ["hard", "raises", JS,
`const bare = Object.create(null);
console.log("value: " + bare);`,
    "TypeError", ["It logs value: [object Object]", "It logs value: null", "It logs value: undefined"],
    "An object with no prototype has no toString or valueOf, so it can't become a primitive."],
  ["hard", "raises", JS,
`console.log([] == false);`,
    "It logs true", ["It logs false", "TypeError", "It logs undefined"],
    "[] converts to '', which converts to 0, and false also converts to 0."],
];
