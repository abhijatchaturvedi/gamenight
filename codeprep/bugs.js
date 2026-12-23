// Code Detective — "What's the bug?"
// Entry format: [difficulty, kind, language, code, answer, [3 wrong answers], explanation, question?]

const PY = 'python', JS = 'javascript', JAVA = 'java', CPP = 'cpp';

module.exports = [
  // ═════════════ BUG HUNT ═════════════
  ["easy", "bug", PY,
`def total(nums):
    result = 0
    for n in nums:
        result = n
    return result`,
    "result = n overwrites the total; it should be result += n",
    ["The loop skips the first element; use range(len(nums))", "result is local to the loop, so the return sees 0", "It returns inside the loop, so only one item is summed"],
    "As written, it returns the last element instead of the sum.",
    "This should return the sum of the list. What's the bug?"],
  ["easy", "bug", PY,
`def is_even(n):
    return n % 2 == 1`,
    "It tests for odd; it should compare n % 2 to 0",
    ["% binds weaker than ==, so it parses as n % (2 == 1)", "It fails for negative n, since -3 % 2 is -1", "It should use n // 2 to get the remainder"],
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
    "best = 0 breaks all-negative arrays; start at arr[0]",
    ["> should be >=, or ties are never recorded", "for...of yields indices, so x is a position, not a value", "best should be declared with const"],
    "max([-5, -2]) returns 0, which isn't in the array.",
    "This should return the largest number in the array. What's the bug?"],
  ["easy", "bug", PY,
`def count_to(n):
    for i in range(1, n):
        print(i)`,
    "range(1, n) stops at n − 1; use range(1, n + 1)",
    ["range(1, n) starts at 0, so it prints 0 first", "i must be converted with str() before print", "It prints n twice because range is inclusive"],
    "The end of range() is exclusive. This is a classic off-by-one error.",
    "This should print 1 through n. What's the bug?"],
  ["easy", "bug", JAVA,
`String input = scanner.nextLine();
if (input == "yes") {
    proceed();
}`,
    "== compares references; use input.equals(\"yes\")",
    ["nextLine() keeps the trailing newline, so it's \"yes\\n\"", "== compares case-insensitively, so it's the wrong check", "The if body needs braces on the same line as proceed()"],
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
    "counts[word] doesn't exist yet, so += raises KeyError",
    ["+= on a dict value creates a copy, so counts stays empty", "Words must be lowercased before they can be dict keys", "The loop variable shadows the counts dict on each pass"],
    "You can't increment a key that doesn't exist yet. defaultdict(int) or Counter handles this.",
    "This should count how often each word appears. What's the bug?"],
  ["easy", "bug", JS,
`function isEmpty(arr) {
  return arr === [];
}`,
    "=== compares references, so it's never true",
    ["[] is coerced to \"\", so it only matches empty strings", "=== can't compare arrays; use == instead", "arr is passed by value, so the comparison sees a copy"],
    "Every [] literal creates a new array object, which is never identical to arr.",
    "isEmpty([]) returns false. Why?"],
  ["medium", "bug", JS,
`let x = 5;
if (x = 10) {
  console.log("x is ten");
}`,
    "= assigns 10 (truthy); use === 10",
    ["let x is hoisted as undefined inside the if block", "5 and 10 are coerced to strings before comparing", "console.log runs asynchronously before the check"],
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
    "lo = mid can loop forever; use lo = mid + 1",
    ["(lo + hi) // 2 rounds up, so mid can skip the target", "hi should start at len(a), not len(a) - 1", "The condition should be lo < hi, or it overshoots"],
    "When lo == mid, the range never shrinks. For example, search([1, 3], 3) spins forever.",
    "This binary search sometimes never returns. Why?"],
  ["medium", "bug", PY,
`def add_user(name, users=[]):
    users.append(name)
    return users`,
    "The default list is shared across calls; default to None",
    ["append returns the list, so both calls see each other's result", "Strings are interned, so 'a' and 'b' end up in one list", "users is a global, since defaults live at module scope"],
    "Use users=None, then if users is None: users = []. The default is evaluated only once.",
    "Calling add_user('a') and then add_user('b') returns ['a', 'b']. Why?"],
  ["medium", "bug", JS,
`async function saveAll(items) {
  items.forEach(async (item) => {
    await save(item);
  });
  console.log("all saved");
}`,
    "forEach doesn't wait for async callbacks; use for...of",
    ["await inside an arrow function is silently ignored", "console.log is async, so it runs ahead of the loop", "save() must be wrapped in new Promise to be awaited"],
    "forEach ignores the returned promises, so 'all saved' logs immediately and errors are unhandled.",
    "'all saved' logs before the saves finish. Why?"],
  ["medium", "bug", JAVA,
`int sum = 7, count = 2;
double avg = sum / count;
System.out.println(avg); // prints 3.0`,
    "sum / count is integer division; cast first: (double) sum / count",
    ["println rounds doubles to one decimal place before printing", "double can't store 3.5 exactly, so the value truncates", "count must be declared as a double, not sum"],
    "7 / 2 is evaluated as int (3), then widened to 3.0.",
    "The expected average is 3.5. What's the bug?"],
  ["medium", "bug", PY,
`def remove_evens(nums):
    for n in nums:
        if n % 2 == 0:
            nums.remove(n)
    return nums`,
    "Removing while iterating skips elements",
    ["remove() deletes by index, so it removes the wrong items", "% returns negatives for odd numbers, so evens are missed", "nums is a copy, so the caller's list isn't changed"],
    "remove_evens([2, 4]) returns [4]. Use [n for n in nums if n % 2].",
    "This should remove all even numbers. What's the bug?"],
  ["medium", "bug", JS,
`const scores = [10, 9, 1, 100];
scores.sort();
// expected [1, 9, 10, 100]`,
    "The default sort compares strings; pass (a, b) => a - b",
    ["sort() returns a new array, so scores isn't changed", "sort() is descending by default; call reverse() after", "Integers above 9 are sorted by length, then value"],
    "The result is [1, 10, 100, 9], because the values are compared as text.",
    "Why isn't the array sorted numerically?"],
  ["medium", "bug", CPP,
`int* makeValue() {
    int x = 42;
    return &x;
}`,
    "It returns a pointer to a destroyed local variable",
    ["int* can't be returned by value; it needs int*&", "42 is a literal, so &x points to read-only memory", "x should be declared static const to compile"],
    "Using the dangling pointer is undefined behavior. Return by value, or allocate with std::make_unique.",
    "What's wrong with this function?"],
  ["medium", "bug", PY,
`grid = [[0] * 3] * 3
grid[0][0] = 1
# expected only the top-left cell to change`,
    "All rows are the same list; use [[0] * 3 for _ in range(3)]",
    ["grid[0][0] assigns to the whole first column, not one cell", "[0] * 3 creates three references to one shared int", "Nested lists need grid[0, 0] for indexing"],
    "The outer * 3 copies a reference three times, so every row's first cell becomes 1.",
    "Why does the first column of every row change?"],
  ["medium", "bug", JAVA,
`for (String name : names) {
    if (name.isEmpty()) {
        names.remove(name);
    }
}`,
    "Removing during for-each throws ConcurrentModificationException",
    ["isEmpty() throws on null names, which crashes the loop", "remove(Object) needs an index, so it throws ClassCastException", "for-each iterates a copy, so remove has no effect"],
    "Use names.removeIf(String::isEmpty) or an Iterator's remove().",
    "This crashes at runtime. Why?"],
  ["medium", "bug", PY,
`def fact(n):
    if n == 1:
        return 1
    return n * fact(n - 1)

fact(0)`,
    "The base case misses n = 0, so it recurses forever",
    ["fact(0) returns 0, and multiplying by 0 raises an error", "Python can't recurse more than 10 levels by default", "n - 1 must be wrapped in int() for recursion to work"],
    "fact(0) calls fact(−1), fact(−2) and so on, until RecursionError.",
    "fact(0) crashes. Why?"],
  ["medium", "bug", PY,
`try:
    value = int(text)
except:
    value = 0`,
    "The bare except swallows every error; catch ValueError",
    ["int() returns None on bad input, so except never runs", "value is local to try, so it's undefined afterwards", "except without finally re-raises the exception"],
    "Overly broad exception handling hides real bugs. Catch the specific exception you expect.",
    "What is the main problem with this code?"],
  ["medium", "bug", JS,
`async function loadUser(url) {
  const data = fetch(url).json();
  return data.name;
}`,
    "fetch returns a Promise; await it before calling .json()",
    [".json() only exists on XMLHttpRequest responses, not fetch", "url must be wrapped in new URL(url) before calling fetch", "data.name must be awaited separately as well"],
    "You need two awaits: one for the response and one for parsing the body: const res = await fetch(url); const data = await res.json();",
    "This throws 'json is not a function'. Why?"],
  ["medium", "bug", PY,
`if name is "admin":
    grant_access()`,
    "is checks identity, not equality; use ==",
    ["input strings keep a trailing newline, so they differ", "is compares case-insensitively, so it's unreliable", "grant_access must be called before the comparison"],
    "Two equal strings may be different objects. Python even warns about 'is' with a literal.",
    "Access is sometimes denied even when name is 'admin'. Why?"],
  ["hard", "bug", PY,
`def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        seen[n] = i
        if target - n in seen:
            return [seen[target - n], i]`,
    "It stores n before checking, so n can pair with itself",
    ["enumerate yields (value, index), so i and n are swapped", "seen[n] should store target - n, not the index", "It should check target + n in seen, not target - n"],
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
    "hashCode() isn't overridden to match equals",
    ["equals must take Point, not Object, to be used by HashSet", "The instanceof pattern binds p after the && runs", "x and y must be final for equals to work"],
    "The equals/hashCode contract says equal objects must have equal hash codes. Override hashCode with Objects.hash(x, y).",
    "Why can't the HashSet find the point?"],
  ["hard", "bug", CPP,
`std::vector<int> v = {0, 1, 0, 2};
for (auto it = v.begin(); it != v.end(); ++it) {
    if (*it == 0) v.erase(it);
}`,
    "erase invalidates it; use it = v.erase(it)",
    ["erase shifts elements, so v.end() must be cached", "*it reads a copy, so the comparison never matches", "++it should be it++ so it advances after erasing"],
    "After erase, it is invalid, so using it is undefined behavior. The erase-remove idiom is the cleanest fix.",
    "This removal loop can crash or skip elements. Why?"],
  ["hard", "bug", JS,
`var buttons = document.querySelectorAll("button");
for (var i = 0; i < buttons.length; i++) {
  buttons[i].onclick = function () {
    alert("Button " + i);
  };
}`,
    "All handlers share one var i; use let",
    ["onclick only stores the last function assigned", "querySelectorAll returns a live list that keeps changing", "String + number concatenation freezes the first value"],
    "let gives each iteration its own binding. Older code used an IIFE to capture i.",
    "Every button alerts the same number. Why?"],
  ["hard", "bug", PY,
`total = 0.0
for price in [0.1, 0.2]:
    total += price
if total == 0.3:
    apply_discount()`,
    "0.1 + 0.2 isn't exactly 0.3; compare with math.isclose",
    ["+= on floats rounds down to the nearest tenth", "total is reset to 0.0 on every iteration", "== can't compare floats in Python and returns None"],
    "Never compare floats with ==. For money, use Decimal or integer cents.",
    "apply_discount() never runs. Why?"],
  ["hard", "bug", JAVA,
`Integer a = 1000, b = 1000;
if (a == b) {
    System.out.println("same");
}`,
    "== compares Integer references; use equals",
    ["Autoboxing turns 1000 into a Long, which isn't == Integer", "Integer caches all values, so a and b share a reference", "The if needs .intValue() on one side only"],
    "Autoboxing caches only small values, so 100 == 100 is true but 1000 == 1000 is false.",
    "Why doesn't this print 'same'?"],
  ["hard", "bug", CPP,
`for (size_t i = v.size() - 1; i >= 0; --i) {
    std::cout << v[i];
}`,
    "size_t is unsigned, so i >= 0 is always true",
    ["v.size() - 1 is evaluated once, so the loop stays stale", "--i decrements before the check, so v[0] is skipped", "std::cout buffers output, so nothing prints until exit"],
    "When i reaches 0 and decrements, it wraps to SIZE_MAX. Use for (size_t i = v.size(); i-- > 0;).",
    "This reverse loop never terminates (and misbehaves on empty vectors). Why?"],
  ["hard", "bug", JAVA,
`int mid = (lo + hi) / 2;`,
    "lo + hi can overflow; use lo + (hi - lo) / 2",
    ["Integer division rounds toward zero, which biases mid left", "mid should be (lo + hi + 1) / 2 to avoid an infinite loop", "/ should be >> because division is slower"],
    "For arrays with over a billion elements, the sum can exceed Integer.MAX_VALUE and go negative.",
    "This binary-search midpoint line has a subtle bug. What is it?"],
  ["hard", "bug", JAVA,
`class Counter {
    private int count = 0;
    public void increment() { count++; }
}
// called from 8 threads, 1000 times each`,
    "count++ isn't atomic, so updates are lost",
    ["Each thread gets its own copy of the private field", "The JIT removes increments that look unused", "int caches values, so count++ is skipped"],
    "count++ is read-modify-write. Use AtomicInteger or synchronized.",
    "The final count is often below 8000. Why?"],
  ["hard", "bug", PY,
`import threading
cache = {}
def get(key):
    if key not in cache:
        cache[key] = expensive(key)
    return cache[key]`,
    "Check-then-set isn't atomic, so two threads can both miss",
    ["The GIL blocks dict writes, so the second write retries", "'not in' reads a stale copy of cache in each thread", "Global dicts are copied per thread, so caches diverge"],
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
    "total starts as undefined, so += gives NaN",
    ["item.price is a string, so += concatenates", "for...of yields indices, so item.price is undefined", "let total is block-scoped, so return sees a new one"],
    "undefined + number is NaN, and NaN stays NaN after every addition.",
    "getTotal returns NaN. Why?"],
  ["hard", "bug", PY,
`def average(nums):
    return sum(nums) / len(nums)

average([])`,
    "An empty list raises ZeroDivisionError",
    ["sum() of an empty list raises TypeError", "Negative numbers make len() return the wrong count", "Floats in nums make / raise ValueError"],
    "Decide what an empty input should mean (0, None, or raising a clear error) and handle it.",
    "This crashes on one kind of input. Which, and why?"],
  // ═════════════ MORE BUG HUNT ═════════════
  ["easy", "bug", PY,
`def greet(name):
    print("Hello, " + name)

message = greet("Ada")
print(message.upper())`,
    "greet returns None, so .upper() fails",
    ["print returns the string, but upper() needs a copy", "\"Hello, \" + name fails because name isn't a str", "message is local to greet and undefined outside it"],
    "A function without a return statement returns None.",
    "This crashes on the last line. Why?"],
  ["easy", "bug", PY,
`def last(items):
    return items[len(items)]`,
    "Off by one: the last index is len(items) − 1",
    ["len() counts from 1, so items[len] needs a cast", "Lists can't be indexed with a function call result", "Empty lists return None, which raises IndexError"],
    "Indices go from 0 to len − 1.",
    "This should return the last element, but it raises IndexError. Why?"],
  ["easy", "bug", PY,
`password = input("Password: ")
if len(password) > 8 or password.isdigit():
    print("Strong")`,
    "'or' should be 'and not': all-digit passwords pass",
    ["len(password) > 8 rejects exactly 8 characters", "isdigit() returns True for any string with a digit", "input() includes the newline, so len is off by one"],
    "The intent is to require length AND forbid all-digit passwords, but the logic accepts either condition.",
    "'12345' prints Strong. What's wrong with the condition?"],
  ["easy", "bug", PY,
`total = 0
for i in range(len(prices)):
    total += prices[1]`,
    "It adds prices[1] every time instead of prices[i]",
    ["range(len(prices)) skips the last price", "total += returns a copy, so total stays 0", "prices[1] is the first price, so it's off by one"],
    "Better still is for p in prices: total += p.",
    "The total is wrong. What's the bug?"],
  ["easy", "bug", PY,
`if score > 90:
    grade = "A"
if score > 80:
    grade = "B"
else:
    grade = "C"`,
    "The second 'if' should be 'elif'",
    ["score > 90 should be score >= 90, so 95 fails", "else binds to the first if, so grade is reset", "grade must be initialised before the first if"],
    "Independent ifs both run, so the later one wins.",
    "A score of 95 gets 'B'. Why?"],
  ["easy", "bug", PY,
`name = input("Name: ")
if name == "":
print("Please enter a name")`,
    "The body of the if isn't indented",
    ["== should be =", "input needs a type", "Empty strings can't be compared"],
    "Python uses indentation to define blocks, so this raises IndentationError.",
    "Why won't this code run at all?"],
  ["easy", "bug", JS,
`const nums = [1, 2, 3];
for (let i = 0; i <= nums.length; i++) {
  console.log(nums[i] * 2);
}`,
    "i <= nums.length runs once too often; use <",
    ["let i is block-scoped, so nums[i] is undefined", "nums[i] * 2 overflows for the last element", "console.log coerces 2 * 3 to NaN"],
    "nums[3] is undefined, and undefined * 2 is NaN.",
    "The last line printed is NaN. Why?"],
  ["easy", "bug", JS,
`function double(n) {
  n * 2;
}
console.log(double(4));`,
    "It has no return, so it returns undefined",
    ["n * 2 is coerced to a string, so it logs nothing", "double is reserved for the Number type", "Function arguments are passed by reference in JS"],
    "Block-bodied functions need an explicit return. Arrow expressions like n => n * 2 return implicitly.",
    "This logs undefined instead of 8. Why?"],
  ["easy", "bug", JS,
`const input = "5";
if (input === 5) {
  console.log("five");
}`,
    "=== doesn't coerce, so \"5\" never equals 5",
    ["const strings are frozen, so comparisons fail", "=== compares by reference, and \"5\" is a new object", "The string \"5\" includes a hidden null terminator"],
    "Form inputs and query params are always strings.",
    "'five' is never logged. Why?"],
  ["easy", "bug", JS,
`const user = { name: "Ada" };
console.log("Hello, " + user.Name);`,
    "Property names are case-sensitive: use user.name",
    ["user is const, so its properties can't be read", "+ converts user to \"[object Object]\" first", "Object literals need quoted keys to be read"],
    "user.Name is undefined, so this logs 'Hello, undefined'.",
    "This logs 'Hello, undefined'. What's wrong?"],
  ["easy", "bug", JAVA,
`int[] nums = {3, 5, 7};
for (int i = 1; i <= nums.length; i++) {
    System.out.println(nums[i]);
}`,
    "Indices run 0 to length − 1; this skips [0] and overruns",
    ["nums.length is 2 because length is zero-based in Java", "i <= length is fine, but i should start at 0 instead", "println buffers ints, so the last one is lost"],
    "It throws ArrayIndexOutOfBoundsException when i == 3.",
    "What's the bug in this loop?"],
  ["easy", "bug", JAVA,
`public static int sum(int[] a) {
    int total;
    for (int x : a) total += x;
    return total;
}`,
    "total is never initialized",
    ["Enhanced for loops need an index variable", "total must be declared final in the loop", "int sum overflows, so it must return long"],
    "Local variables have no default value in Java. Write int total = 0.",
    "Why doesn't this compile?"],
  ["easy", "bug", CPP,
`int x;
std::cout << x + 1 << std::endl;`,
    "x is uninitialized, so reading it is undefined",
    ["x + 1 overflows because int is 16 bits", "endl flushes before the value is computed", "<< has higher precedence than +, so it prints x"],
    "Local primitives aren't zero-initialized in C++.",
    "This sometimes prints garbage. Why?"],
  ["easy", "bug", CPP,
`if (count = 0) {
    std::cout << "empty";
}`,
    "= assigns 0, which is false; use ==",
    ["count is unsigned, so 0 is treated as true", "The braces make cout run in a separate scope", "\"empty\" needs std::endl to be printed"],
    "Compilers warn about this, so enable -Wall.",
    "'empty' is never printed, even when count is 0. Why?"],
  ["medium", "bug", PY,
`def append_log(msg, log=[]):
    log.append(msg)
    return log

a = append_log("x")
b = append_log("y")`,
    "Both calls share one default list",
    ["append returns the list, so a is rebound to b", "Strings are interned, so \"x\" and \"y\" share storage", "log is a global, so it persists between modules"],
    "Use log=None and create a new list inside the function.",
    "Why does a end up containing 'y'?"],
  ["medium", "bug", PY,
`import json
with open("data.json") as f:
    data = json.load(f)
data["count"] += 1
json.dump(data, open("data.json"))`,
    "The second open is read-only; it needs mode 'w'",
    ["json.load closes the file, so dump can't write", "data[\"count\"] is a string, so += fails silently", "json.dump needs indent= or it writes nothing"],
    "The default mode is 'r', so dump fails. Unclosed files may also lose data.",
    "The file never gets updated. Why?"],
  ["medium", "bug", PY,
`def find(items, target):
    for i, item in enumerate(items):
        if item == target:
            return i
        else:
            return -1`,
    "It returns −1 after the first item; return after the loop",
    ["enumerate yields (item, index), so i holds the value", "== compares identity for ints above 256, so 3 never matches", "It should use break instead of return i"],
    "The else branch exits on the first mismatch.",
    "find([1, 2, 3], 3) returns −1. Why?"],
  ["medium", "bug", PY,
`def copy_board(board):
    return board[:]

new = copy_board([[0, 0], [0, 0]])
new[0][0] = 1`,
    "board[:] is a shallow copy; the rows are shared",
    ["Slicing returns a view, so writes go to the original", "new[0][0] = 1 rebinds the outer list", "Lists are passed by reference into copy_board"],
    "Use [row[:] for row in board] or copy.deepcopy(board).",
    "Changing new also changes the original board. Why?"],
  ["medium", "bug", PY,
`import datetime

def log(msg, when=datetime.datetime.now()):
    print(when, msg)`,
    "The default is evaluated once, at definition time",
    ["datetime.now() caches the first result per process", "print formats datetimes to the minute", "when must be passed as a keyword argument"],
    "Use when=None and call now() inside the function.",
    "Every log line shows the same timestamp. Why?"],
  ["medium", "bug", PY,
`def safe_div(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        print("cannot divide")

result = safe_div(1, 0) + 1`,
    "The except branch returns None, so None + 1 fails",
    ["ZeroDivisionError isn't raised for ints, only floats", "print in except returns \"cannot divide\"", "try/except re-raises after the except body runs"],
    "Return a value, re-raise, or let the error propagate.",
    "The last line crashes with TypeError. Why?"],
  ["medium", "bug", PY,
`class Account:
    balance = []

    def deposit(self, amount):
        self.balance.append(amount)`,
    "balance is a class attribute shared by all accounts",
    ["self.balance creates a copy, so append is lost", "Methods modify the class unless marked @staticmethod", "Lists in classes must be declared with field()"],
    "Initialize per-instance state in __init__: self.balance = [].",
    "Depositing into one account shows up in all accounts. Why?"],
  ["medium", "bug", PY,
`words = ["apple", "Banana", "cherry"]
words.sort()
print(words[0])  # expected 'apple'`,
    "Uppercase sorts before lowercase; use key=str.lower",
    ["sort() orders strings by length first, then alphabetically", "sort() is descending for strings by default", "words[0] returns the last element after sorting"],
    "This prints 'Banana', because 'B' (66) comes before 'a' (97).",
    "Why isn't 'apple' first?"],
  ["medium", "bug", PY,
`for i in range(10):
    if i % 3 == 0:
        continue
        print("skipping", i)
    print(i)`,
    "The print after continue is unreachable",
    ["continue exits the whole loop on the first multiple", "i % 3 == 0 is never true, since range starts at 1", "print with two arguments is a syntax error"],
    "continue jumps straight to the next iteration.",
    "'skipping' is never printed. Why?"],
  ["medium", "bug", PY,
`def flatten(nested):
    result = []
    for item in nested:
        if isinstance(item, list):
            flatten(item)
        else:
            result.append(item)
    return result`,
    "The recursive result is discarded; extend result with it",
    ["isinstance(item, list) is False for nested lists", "result is shared across calls, so it's overwritten", "The base case is missing, so recursion stops early"],
    "flatten([1, [2, 3]]) returns [1].",
    "Nested values go missing. Why?"],
  ["medium", "bug", PY,
`with open("users.csv") as f:
    lines = f.readlines()
for line in lines:
    name, age = line.split(",")
    print(int(age) + 1)`,
    "The header row makes int('age') fail",
    ["readlines() keeps newlines, so int() can't parse", "split(\",\") returns three parts for every line", "The file is closed before the for loop runs"],
    "Use the csv module or skip the first line. int() tolerates the trailing newline.",
    "This crashes on the very first line of a normal CSV. Why?"],
  ["medium", "bug", JS,
`const total = [0.1, 0.2, 0.3].reduce((sum, x) => sum + x);
if (total === 0.6) console.log("ok");`,
    "Floating-point error: total is 0.6000000000000001",
    ["reduce without an initial value skips the first element", "=== compares by reference, and floats are boxed", "reduce returns a string when given decimals"],
    "Use Math.abs(total − 0.6) < Number.EPSILON, or work in integer cents.",
    "'ok' is never logged. Why?"],
  ["medium", "bug", JS,
`const ids = ["10", "9", "1"];
const max = ids.sort().pop();`,
    "sort() compares strings, so \"9\" ends up last",
    ["pop() removes the first element, not the last", "sort() is descending for numeric strings", "const arrays can't be reordered in place"],
    "Map the ids to numbers and use Math.max(...nums).",
    "max should be '10'. Why isn't it?"],
  ["medium", "bug", JS,
`class Timer {
  constructor() { this.ticks = 0; }
  start() {
    setInterval(function () {
      this.ticks++;
    }, 1000);
  }
}`,
    "'this' isn't the Timer inside a regular function",
    ["setInterval runs once unless given a repeat count", "ticks++ on a property creates a new local", "setInterval needs a bound method name string"],
    "Arrow functions capture this from the enclosing method.",
    "ticks never increases. Why?"],
  ["medium", "bug", JS,
`const settings = { theme: "dark" };
const copy = settings;
copy.theme = "light";
console.log(settings.theme);  // expected "dark"`,
    "copy is the same object; clone with { ...settings }",
    ["const objects are deep-frozen, so assignment is ignored", "console.log is async and shows the later value", "theme is a getter, so the assignment overrides it"],
    "Assignment copies the reference, not the object.",
    "Why does settings.theme change?"],
  ["medium", "bug", JS,
`async function getData() {
  try {
    return fetch("/api");
  } catch (e) {
    return null;
  }
}`,
    "Without await, the rejection escapes the try",
    ["fetch never rejects, even on network failure", "catch only handles errors with an error code", "Returning inside try skips the catch block"],
    "Use return await fetch(...) inside try blocks.",
    "Network errors escape the catch block. Why?"],
  ["medium", "bug", JS,
`function sum() {
  let total = 0;
  for (const n of arguments) total += n;
  return total;
}
const add = () => sum(...arguments);`,
    "Arrow functions have no own arguments object",
    ["for...of can't iterate arguments in strict mode", "Spread can't be used on function call arguments", "sum's total is shared between calls via closure"],
    "Inside the arrow, arguments refers to the enclosing scope (or doesn't exist at all).",
    "add(1, 2) doesn't return 3. Why?"],
  ["medium", "bug", JS,
`const results = [];
const urls = ["/a", "/b"];
urls.forEach(async (u) => results.push(await fetch(u)));
console.log(results.length);`,
    "forEach doesn't await, so results is still empty",
    ["push can't store Response objects", "await inside forEach throws, so nothing runs", "results is const, so push creates a new array"],
    "Use const results = await Promise.all(urls.map(fetch)).",
    "This logs 0. Why?"],
  ["medium", "bug", JS,
`const price = parseFloat(input.value);
if (price == NaN) {
  showError();
}`,
    "NaN never equals anything; use Number.isNaN",
    ["parseFloat returns null for bad input", "== coerces NaN to 0 before comparing", "input.value is always numeric for number inputs"],
    "NaN == NaN is false.",
    "showError() never runs for bad input. Why?"],
  ["medium", "bug", JS,
`const date = new Date(2024, 1, 30);
console.log(date.getMonth());  // expected February 30th to be rejected`,
    "Months are 0-based and invalid dates roll over",
    ["new Date with numbers treats them as UTC milliseconds", "getMonth() is 1-based, so February is 2", "Date only validates when parsing a string"],
    "Month 1 is February. The 30th overflows into March. Validate the inputs yourself.",
    "No error is raised for an impossible date. Why?"],
  ["medium", "bug", JAVA,
`String s = null;
if (s.equals("yes")) {
    System.out.println("ok");
}`,
    "s is null; use \"yes\".equals(s)",
    ["equals is case-sensitive, so it throws on mismatch", "String literals can't be compared with equals", "println throws when the string is null"],
    "Putting the literal first is null-safe. Objects.equals(a, b) also works.",
    "This crashes with NullPointerException. How do you fix it?"],
  ["medium", "bug", JAVA,
`List<Integer> list = new ArrayList<>(List.of(10, 20, 30));
list.remove(10);`,
    "remove(10) removes by index; use Integer.valueOf(10)",
    ["List.of makes the copy immutable, so remove throws", "remove(Object) needs equals overridden on Integer", "ArrayList indices start at 1, so 10 is invalid"],
    "The overloads are remove(int index) and remove(Object o).",
    "This throws IndexOutOfBoundsException. Why?"],
  ["medium", "bug", JAVA,
`Map<String, Integer> counts = new HashMap<>();
for (String w : words) {
    counts.put(w, counts.get(w) + 1);
}`,
    "get returns null for new words; use merge or getOrDefault",
    ["put fails because Integer is immutable once boxed", "HashMap needs an initial capacity for String keys", "counts.get(w) returns 0 for missing keys, so it's fine"],
    "Use counts.merge(w, 1, Integer::sum).",
    "This crashes on the first word. Why?"],
  ["medium", "bug", JAVA,
`double price = 0.1 + 0.2;
if (price == 0.3) {
    applyDiscount();
}`,
    "0.1 + 0.2 isn't exactly 0.3; use a tolerance",
    ["== on doubles compares their boxed references", "double literals are rounded to float precision", "0.3 must be written as 0.3d to be a double"],
    "Use BigDecimal for money.",
    "applyDiscount() never runs. Why?"],
  ["medium", "bug", JAVA,
`public class Box {
    private int size;
    public Box(int size) {
        size = size;
    }
}`,
    "size = size assigns the parameter to itself",
    ["private fields can only be set in a static block", "int fields reset to 0 after the constructor ends", "The constructor needs to call super() first"],
    "The field stays 0. IDEs flag this as a self-assignment.",
    "new Box(5).size is 0. Why?"],
  ["medium", "bug", JAVA,
`String result = "";
for (int i = 0; i < 100000; i++) {
    result += i;
}`,
    "+= copies the whole string each time (O(n²))",
    ["int-to-String conversion allocates a new Integer", "The loop runs 100000² times because of +=", "String literals are interned and rehashed each time"],
    "Strings are immutable, so each += allocates a new string.",
    "This is extremely slow. Why?"],
  ["medium", "bug", CPP,
`std::string name = "Ada";
const char* p = (name + "!").c_str();
std::cout << p;`,
    "p points into a temporary that's already destroyed",
    ["c_str() returns a copy that isn't null-terminated", "+ appends to name in place, so p aliases it", "cout prints the pointer address, not the text"],
    "This is a dangling pointer and undefined behavior. Keep the string alive in a variable.",
    "This sometimes prints garbage. Why?"],
  ["medium", "bug", CPP,
`void addOne(std::vector<int> v) {
    v.push_back(1);
}
// addOne(nums); nums is unchanged`,
    "v is passed by value; take std::vector<int>&",
    ["push_back reallocates and discards the new element", "vectors are copied back only if returned", "The function must be declared inline to modify nums"],
    "It is also an expensive copy for large vectors.",
    "Why doesn't nums change?"],
  ["medium", "bug", CPP,
`int* data = new int[100];
// ... use data ...
delete data;`,
    "new[] must be freed with delete[]",
    ["delete must be followed by data = nullptr", "new int[100] needs free(), not delete", "Arrays must be freed element by element"],
    "Mismatched delete is undefined behavior. Prefer std::vector or std::unique_ptr<int[]>.",
    "What's wrong with how this memory is freed?"],
  ["medium", "bug", CPP,
`int a = 50000, b = 50000;
long long product = a * b;`,
    "a * b overflows in int before it's widened",
    ["long long is 32-bit on most compilers", "The product is truncated to fit a float", "int can't hold 50000 on 64-bit systems"],
    "Signed overflow is undefined behavior.",
    "product isn't 2,500,000,000. Why?"],
  ["medium", "bug", CPP,
`std::vector<int> v = {1, 2, 3};
for (int x : v) {
    x *= 2;
}`,
    "x is a copy; use int& x",
    ["Range-for iterates in reverse, so values swap", "*= on int returns a new value, not a reference", "v is const in a range-for loop by default"],
    "Use auto& when you intend to mutate.",
    "v is unchanged after the loop. Why?"],
  ["hard", "bug", PY,
`import threading
balance = 100

def withdraw(n):
    global balance
    if balance >= n:
        balance -= n

threads = [threading.Thread(target=withdraw, args=(80,)) for _ in range(2)]`,
    "The check and update aren't atomic, so both pass",
    ["global balance is copied into each thread", "Threads run sequentially, but -= rounds negatives", "withdraw runs twice per thread because of target="],
    "This is a race condition. Protect the check-and-update with a threading.Lock.",
    "Sometimes balance ends at −60. Why?"],
  ["hard", "bug", PY,
`import asyncio

async def fetch_all(urls):
    results = []
    for u in urls:
        results.append(await fetch(u))
    return results`,
    "Each await finishes before the next starts; use gather",
    ["append blocks the event loop while waiting", "async functions always run on a single thread pool", "await inside a for loop makes the calls synchronous I/O"],
    "Awaiting inside the loop serializes the requests. asyncio.gather(*(fetch(u) for u in urls)) runs them concurrently.",
    "This async code is as slow as synchronous code. Why?"],
  ["hard", "bug", PY,
`def get_user(id, cache={}):
    if id not in cache:
        cache[id] = db.load(id)
    return cache[id]`,
    "The shared default dict is never invalidated",
    ["Dict lookups copy the value, so updates are lost", "'not in' scans every key, which leaks memory", "db.load returns a cached object from the driver"],
    "Use functools.lru_cache(maxsize=…) or an explicit cache with expiry.",
    "User updates never show up, and memory keeps growing. Why?"],
  ["hard", "bug", PY,
`import os
def read_config(name):
    path = "/srv/configs/" + name
    return open(path).read()`,
    "Path traversal: name can contain '../'",
    ["open() without a mode opens the file for writing", "+ joins paths with the wrong separator on Windows", "read() leaves the file handle open, leaking secrets"],
    "Resolve the path and check that it is still inside the base directory.",
    "What's the security bug?"],
  ["hard", "bug", PY,
`query = "SELECT * FROM users WHERE name = '" + name + "'"
cursor.execute(query)`,
    "SQL injection; use a parameterized query",
    ["SELECT * leaks the password column to the caller", "execute without commit leaves the table locked", "The quotes break names containing spaces"],
    "A name like x' OR '1'='1 changes the query's logic.",
    "What's the security bug?"],
  ["hard", "bug", PY,
`def chunks(items, size):
    for i in range(0, len(items), size):
        yield items[i:i + size - 1]`,
    "The slice end is off by one; use items[i:i + size]",
    ["range's step skips every other chunk", "yield returns a copy, so items are lost", "The last chunk is dropped when len isn't even"],
    "Slice ends are already exclusive.",
    "chunks([1, 2, 3, 4], 2) yields [1] and [3]. Why?"],
  ["hard", "bug", PY,
`def is_prime(n):
    for d in range(2, int(n ** 0.5)):
        if n % d == 0:
            return False
    return n > 1`,
    "range stops before √n, so 9 is never tested by 3",
    ["n ** 0.5 returns a float, so % fails silently", "It should start at d = 1 to catch squares", "return n > 1 is wrong for odd numbers"],
    "For n = 9, range(2, 3) checks only 2.",
    "is_prime(9) returns True. Why?"],
  ["hard", "bug", PY,
`def merge(a, b):
    result = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i]); i += 1
        else:
            result.append(b[j]); j += 1
    return result`,
    "Leftover elements are never appended",
    ["<= should be <, or equal elements are dropped", "i and j are shared, so one list is skipped", "result is returned before the loop finishes"],
    "When one list runs out, the rest of the other is dropped.",
    "merge([1, 5], [2]) returns [1, 2]. Why?"],
  ["hard", "bug", JS,
`let cache = {};
function memo(key, compute) {
  if (!cache[key]) cache[key] = compute();
  return cache[key];
}`,
    "Falsy results like 0 are never cached",
    ["Object keys are converted to strings, so keys collide", "compute() is called twice on the first lookup", "let cache is reset every time memo is called"],
    "Use a Map with cache.has(key).",
    "Expensive calls that return 0 run every time. Why?"],
  ["hard", "bug", JS,
`element.innerHTML = "<p>Hello, " + userComment + "</p>";`,
    "XSS: user input is inserted as HTML",
    ["innerHTML is slow, so it blocks rendering", "+ creates a new string, leaking memory", "The <p> tag isn't closed, so the DOM breaks"],
    "A comment with an img tag and an onerror handler runs the attacker's script.",
    "What's the security bug?"],
  ["hard", "bug", JS,
`const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function retry(fn) {
  for (let i = 0; i < 3; i++) {
    try { return await fn(); }
    catch { sleep(1000); }
  }
}`,
    "sleep isn't awaited, so there's no delay",
    ["setTimeout's callback receives the wrong argument", "return await fn() exits the loop on failure too", "let i is reset to 0 on each iteration"],
    "Write await sleep(1000). Also consider rethrowing after the last attempt.",
    "The retries happen instantly instead of 1 second apart. Why?"],
  ["hard", "bug", JS,
`function debounce(fn, ms) {
  return (...args) => {
    let t;
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}`,
    "t is created per call, so the old timer is never cleared",
    ["clearTimeout runs before setTimeout returns an id", "...args captures the first call's arguments only", "Arrow functions can't close over setTimeout ids"],
    "Move let t outside, into the closure.",
    "The debounced function fires on every call. Why?"],
  ["hard", "bug", JS,
`const items = [{ id: 2 }, { id: 10 }, { id: 1 }];
items.sort((a, b) => a.id > b.id ? 1 : 0);`,
    "The comparator never returns a negative number",
    ["sort compares ids as strings, so 10 < 2", "Ternary comparators make sort use insertion order", "sort is unstable for arrays of objects"],
    "Comparators must return negative, zero or positive consistently.",
    "The order is unreliable. Why?"],
  ["hard", "bug", JS,
`app.get("/user", async (req, res) => {
  const user = await db.find(req.query.id);
  res.json(user);
});`,
    "A rejected db.find is never handled",
    ["res.json must be awaited, or it never sends", "req.query.id is a promise, so db.find hangs", "async route handlers block the event loop"],
    "Express 4 doesn't catch async errors. Express 5 does.",
    "When the database fails, requests hang. Why?"],
  ["hard", "bug", JS,
`const counts = {};
for (const word of text.split(" ")) {
  counts[word] = (counts[word] || 0) + 1;
}
// text contains the word "constructor"`,
    "'constructor' is inherited from Object.prototype",
    ["split(\" \") keeps empty strings that collide", "|| 0 treats counts of 1 as falsy", "Object keys are limited to 10 characters"],
    "counts['constructor'] starts as a function, not undefined.",
    "The count for 'constructor' comes out as a long string instead of a number. Why?"],
  ["hard", "bug", JAVA,
`public class Singleton {
    private static Singleton instance;
    public static Singleton get() {
        if (instance == null) instance = new Singleton();
        return instance;
    }
}`,
    "Lazy initialization isn't thread-safe",
    ["static fields are copied per thread", "The constructor runs twice when called via reflection", "== null compares references, so it's always true"],
    "Use a holder class, an enum singleton, or synchronized double-checked locking with volatile.",
    "Under load, two instances sometimes exist. Why?"],
  ["hard", "bug", JAVA,
`try {
    FileInputStream in = new FileInputStream(path);
    process(in);
    in.close();
} catch (IOException e) {
    log(e);
}`,
    "If process throws, close never runs",
    ["catch closes the stream only for IOException", "FileInputStream opens the file twice", "close() must be called before process(in)"],
    "Write try (var in = new FileInputStream(path)) { ... }.",
    "Files stay open after errors. Why?"],
  ["hard", "bug", JAVA,
`boolean running = true;
// thread A: while (running) { work(); }
// thread B: running = false;`,
    "Without volatile, A may never see the update",
    ["boolean writes are buffered until the thread exits", "while (running) is optimized into an if", "running must be static to be shared"],
    "The JIT can hoist the read out of the loop. Mark it volatile or use AtomicBoolean.",
    "Thread A sometimes never stops. Why?"],
  ["hard", "bug", JAVA,
`Set<List<Integer>> seen = new HashSet<>();
List<Integer> key = new ArrayList<>(List.of(1, 2));
seen.add(key);
key.add(3);
System.out.println(seen.contains(key));`,
    "Mutating the key changed its hashCode",
    ["contains compares lists by reference", "HashSet copies the list when it is added", "List.of returns an immutable list, so add fails"],
    "Never mutate objects while they are used as hash keys. Use immutable keys.",
    "This prints false. Why?"],
  ["hard", "bug", CPP,
`std::vector<int> v = {1, 2, 3};
int& first = v[0];
v.push_back(4);
std::cout << first;`,
    "push_back may reallocate, so first dangles",
    ["v[0] returns a copy, so first is stale", "push_back inserts at the front, shifting first", "References to ints are invalidated by cout"],
    "Reallocation invalidates all references, pointers and iterators into the vector.",
    "This sometimes prints garbage. Why?"],
  ["hard", "bug", CPP,
`class Buffer {
    char* data;
public:
    Buffer() : data(new char[64]) {}
    ~Buffer() { delete[] data; }
};
Buffer a;
Buffer b = a;`,
    "The copy shares the pointer, so it's freed twice",
    ["delete[] on a char* must be plain delete instead", "b = a calls the destructor on a before copying", "Global objects are destroyed in the wrong order"],
    "Define a copy constructor and assignment, or use std::vector<char> / std::unique_ptr.",
    "This crashes when the program ends. Why?"],
  ["hard", "bug", CPP,
`std::string s = "hello";
if (s.find("z") >= 0) {
    std::cout << "found";
}`,
    "find returns unsigned size_t, always ≥ 0",
    ["find returns -1 as an int, which is truthy", "find(\"z\") returns the length when missing", ">= on size_t compares the addresses"],
    "When nothing is found, find returns npos, a huge unsigned value.",
    "'found' is always printed. Why?"],
  ["hard", "bug", CPP,
`std::map<std::string, int> ages;
if (ages["bob"] > 30) {
    std::cout << "senior";
}
std::cout << ages.size();  // prints 1`,
    "operator[] inserts missing keys",
    ["> compares the string key, which inserts it", "size() counts buckets, not entries", "map preallocates one default entry"],
    "Use ages.find(\"bob\") != ages.end(), or contains() in C++20.",
    "Why does the map have one entry after only reading?"],
  ["hard", "bug", CPP,
`int counter = 0;
void work() { for (int i = 0; i < 100000; i++) counter++; }
// std::thread t1(work), t2(work); t1.join(); t2.join();`,
    "There's a data race on counter; use std::atomic",
    ["join() runs each thread's work twice", "int counter overflows at 65535", "i is shared between threads, so loops end early"],
    "Unsynchronized concurrent writes are undefined behavior.",
    "The final counter is usually below 200000. Why?"],
];
