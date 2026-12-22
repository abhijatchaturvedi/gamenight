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
  // ═════════════ MORE BUG HUNT ═════════════
  ["easy", "bug", PY,
`def greet(name):
    print("Hello, " + name)

message = greet("Ada")
print(message.upper())`,
    "greet prints but returns None, so message.upper() fails; return the string instead",
    ["print needs an f-string", "name must be uppercase first", "upper() only works on lists"],
    "A function without a return statement returns None.",
    "This crashes on the last line. Why?"],
  ["easy", "bug", PY,
`def last(items):
    return items[len(items)]`,
    "Off by one: the last index is len(items) − 1 (or just use items[-1])",
    ["len() returns a float", "Lists can't be indexed by a variable", "It should return items[0]"],
    "Indices go from 0 to len − 1.",
    "This should return the last element, but it raises IndexError. Why?"],
  ["easy", "bug", PY,
`password = input("Password: ")
if len(password) > 8 or password.isdigit():
    print("Strong")`,
    "'or' should be 'and not': all-digit passwords are being accepted as strong",
    ["len() can't be used on input", "isdigit needs an argument", "print should be return"],
    "The intent is to require length AND forbid all-digit passwords, but the logic accepts either condition.",
    "'12345' prints Strong. What's wrong with the condition?"],
  ["easy", "bug", PY,
`total = 0
for i in range(len(prices)):
    total += prices[1]`,
    "It uses the literal 1 instead of i, so it adds the same price every time",
    ["range(len()) is invalid", "total must be a float", "The loop should start at 1"],
    "Better still is for p in prices: total += p.",
    "The total is wrong. What's the bug?"],
  ["easy", "bug", PY,
`if score > 90:
    grade = "A"
if score > 80:
    grade = "B"
else:
    grade = "C"`,
    "The second 'if' should be 'elif', otherwise 95 gets overwritten with 'B'",
    ["score must be a string", "else needs a condition", "grade must be declared first"],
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
    "i <= nums.length runs one extra time and logs NaN; use i < nums.length",
    ["let should be var", "nums must be declared with let", "console.log can't do math"],
    "nums[3] is undefined, and undefined * 2 is NaN.",
    "The last line printed is NaN. Why?"],
  ["easy", "bug", JS,
`function double(n) {
  n * 2;
}
console.log(double(4));`,
    "It's missing a return, so it returns undefined",
    ["n must be a string", "Function names can't be double", "console.log needs await"],
    "Block-bodied functions need an explicit return. Arrow expressions like n => n * 2 return implicitly.",
    "This logs undefined instead of 8. Why?"],
  ["easy", "bug", JS,
`const input = "5";
if (input === 5) {
  console.log("five");
}`,
    "=== doesn't coerce, so the string '5' never equals the number 5; convert with Number(input)",
    ["=== should be ====", "if needs else", "const can't hold strings"],
    "Form inputs and query params are always strings.",
    "'five' is never logged. Why?"],
  ["easy", "bug", JS,
`const user = { name: "Ada" };
console.log("Hello, " + user.Name);`,
    "Property names are case-sensitive: it should be user.name",
    ["Objects can't be concatenated", "const objects can't be read", "+ doesn't work with strings"],
    "user.Name is undefined, so this logs 'Hello, undefined'.",
    "This logs 'Hello, undefined'. What's wrong?"],
  ["easy", "bug", JAVA,
`int[] nums = {3, 5, 7};
for (int i = 1; i <= nums.length; i++) {
    System.out.println(nums[i]);
}`,
    "Indices start at 0 and end at length − 1; this skips nums[0] and overruns",
    ["Arrays need new int[3] first", "println can't print ints", "i should be a long"],
    "It throws ArrayIndexOutOfBoundsException when i == 3.",
    "What's the bug in this loop?"],
  ["easy", "bug", JAVA,
`public static int sum(int[] a) {
    int total;
    for (int x : a) total += x;
    return total;
}`,
    "total is never initialized; Java refuses to compile it",
    ["Enhanced for loops can't read arrays", "Methods can't be static", "It should return a long"],
    "Local variables have no default value in Java. Write int total = 0.",
    "Why doesn't this compile?"],
  ["easy", "bug", CPP,
`int x;
std::cout << x + 1 << std::endl;`,
    "x is uninitialized, so reading it is undefined behavior",
    ["cout can't print expressions", "endl must be first", "int needs a size"],
    "Local primitives aren't zero-initialized in C++.",
    "This sometimes prints garbage. Why?"],
  ["easy", "bug", CPP,
`if (count = 0) {
    std::cout << "empty";
}`,
    "= assigns 0, which is false, so the branch never runs and count is reset; use ==",
    ["if needs braces on one line", "cout needs a newline", "0 isn't a valid int"],
    "Compilers warn about this, so enable -Wall.",
    "'empty' is never printed, even when count is 0. Why?"],
  ["medium", "bug", PY,
`def append_log(msg, log=[]):
    log.append(msg)
    return log

a = append_log("x")
b = append_log("y")`,
    "Both calls share one default list, so a and b are the same ['x', 'y']",
    ["append returns None", "Strings can't be appended", "Default arguments must be last"],
    "Use log=None and create a new list inside the function.",
    "Why does a end up containing 'y'?"],
  ["medium", "bug", PY,
`import json
with open("data.json") as f:
    data = json.load(f)
data["count"] += 1
json.dump(data, open("data.json"))`,
    "The second open uses read mode; it needs open('data.json', 'w') (in a with block)",
    ["json.load can't read files", "+= doesn't work on dict values", "with can't open JSON"],
    "The default mode is 'r', so dump fails. Unclosed files may also lose data.",
    "The file never gets updated. Why?"],
  ["medium", "bug", PY,
`def find(items, target):
    for i, item in enumerate(items):
        if item == target:
            return i
        else:
            return -1`,
    "It returns −1 after checking only the first item; return −1 after the loop instead",
    ["enumerate gives (item, index)", "== can't compare strings", "It should use break"],
    "The else branch exits on the first mismatch.",
    "find([1, 2, 3], 3) returns −1. Why?"],
  ["medium", "bug", PY,
`def copy_board(board):
    return board[:]

new = copy_board([[0, 0], [0, 0]])
new[0][0] = 1`,
    "board[:] is a shallow copy, so the inner rows are shared; use copy.deepcopy or copy each row",
    ["Slicing returns None", "Lists can't be nested", "new[0][0] is read-only"],
    "Use [row[:] for row in board] or copy.deepcopy(board).",
    "Changing new also changes the original board. Why?"],
  ["medium", "bug", PY,
`import datetime

def log(msg, when=datetime.datetime.now()):
    print(when, msg)`,
    "The default timestamp is computed once at definition time, so every log shows the same time",
    ["datetime must be imported differently", "print can't print dates", "Defaults can't call functions"],
    "Use when=None and call now() inside the function.",
    "Every log line shows the same timestamp. Why?"],
  ["medium", "bug", PY,
`def safe_div(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        print("cannot divide")

result = safe_div(1, 0) + 1`,
    "The except branch returns None implicitly, so None + 1 raises TypeError",
    ["The except clause is wrong", "/ should be //", "try needs finally"],
    "Return a value, re-raise, or let the error propagate.",
    "The last line crashes with TypeError. Why?"],
  ["medium", "bug", PY,
`class Account:
    balance = []

    def deposit(self, amount):
        self.balance.append(amount)`,
    "balance is a class attribute, so every account shares the same list",
    ["append should be extend", "Methods need @staticmethod", "Lists can't hold numbers"],
    "Initialize per-instance state in __init__: self.balance = [].",
    "Depositing into one account shows up in all accounts. Why?"],
  ["medium", "bug", PY,
`words = ["apple", "Banana", "cherry"]
words.sort()
print(words[0])  # expected 'apple'`,
    "Uppercase letters sort before lowercase; use words.sort(key=str.lower)",
    ["sort() returns a new list", "Strings can't be sorted", "print should use words[-1]"],
    "This prints 'Banana', because 'B' (66) comes before 'a' (97).",
    "Why isn't 'apple' first?"],
  ["medium", "bug", PY,
`for i in range(10):
    if i % 3 == 0:
        continue
        print("skipping", i)
    print(i)`,
    "The print after continue is unreachable dead code",
    ["continue exits the whole loop", "% doesn't work in conditions", "range(10) starts at 1"],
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
    "The recursive result is discarded; use result.extend(flatten(item))",
    ["isinstance can't check lists", "Recursion isn't allowed here", "result should be a set"],
    "flatten([1, [2, 3]]) returns [1].",
    "Nested values go missing. Why?"],
  ["medium", "bug", PY,
`with open("users.csv") as f:
    lines = f.readlines()
for line in lines:
    name, age = line.split(",")
    print(int(age) + 1)`,
    "The header row 'name,age' makes int('age') fail; skip the header first",
    ["readlines returns one string", "split needs two arguments", "with closes the file too early for the loop"],
    "Use the csv module or skip the first line. int() tolerates the trailing newline.",
    "This crashes on the very first line of a normal CSV. Why?"],
  ["medium", "bug", JS,
`const total = [0.1, 0.2, 0.3].reduce((sum, x) => sum + x);
if (total === 0.6) console.log("ok");`,
    "Floating-point error makes total 0.6000000000000001; compare with a tolerance",
    ["reduce needs an initial value to run", "=== can't compare numbers", "const can't hold floats"],
    "Use Math.abs(total − 0.6) < Number.EPSILON, or work in integer cents.",
    "'ok' is never logged. Why?"],
  ["medium", "bug", JS,
`const ids = ["10", "9", "1"];
const max = ids.sort().pop();`,
    "String sort orders '10' before '9', so max is '9' rather than '10'",
    ["pop removes the first element", "sort can't handle strings", "const arrays can't be sorted"],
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
    "Inside a regular function callback, 'this' isn't the Timer; use an arrow function",
    ["setInterval needs a string", "ticks must be static", "Classes can't use timers"],
    "Arrow functions capture this from the enclosing method.",
    "ticks never increases. Why?"],
  ["medium", "bug", JS,
`const settings = { theme: "dark" };
const copy = settings;
copy.theme = "light";
console.log(settings.theme);  // expected "dark"`,
    "copy is the same object reference; clone with { ...settings }",
    ["const objects are immutable", "console.log is async", "theme is a reserved word"],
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
    "Without await, a rejected fetch isn't caught by this try/catch",
    ["fetch can't be returned", "catch needs a finally", "async functions can't use try"],
    "Use return await fetch(...) inside try blocks.",
    "Network errors escape the catch block. Why?"],
  ["medium", "bug", JS,
`function sum() {
  let total = 0;
  for (const n of arguments) total += n;
  return total;
}
const add = () => sum(...arguments);`,
    "Arrow functions have no own 'arguments'; use rest parameters (...nums)",
    ["for...of can't iterate arguments", "sum must be async", "Spread is not allowed in calls"],
    "Inside the arrow, arguments refers to the enclosing scope (or doesn't exist at all).",
    "add(1, 2) doesn't return 3. Why?"],
  ["medium", "bug", JS,
`const results = [];
const urls = ["/a", "/b"];
urls.forEach(async (u) => results.push(await fetch(u)));
console.log(results.length);`,
    "forEach doesn't await, so results is still empty when logged",
    ["fetch returns synchronously", "push can't take promises", "urls must be a Set"],
    "Use const results = await Promise.all(urls.map(fetch)).",
    "This logs 0. Why?"],
  ["medium", "bug", JS,
`const price = parseFloat(input.value);
if (price == NaN) {
  showError();
}`,
    "NaN is never equal to anything, including itself; use Number.isNaN(price)",
    ["parseFloat returns strings", "== should be =", "showError needs await"],
    "NaN == NaN is false.",
    "showError() never runs for bad input. Why?"],
  ["medium", "bug", JS,
`const date = new Date(2024, 1, 30);
console.log(date.getMonth());  // expected February 30th to be rejected`,
    "Months are 0-based and invalid dates roll over, so this becomes March 1",
    ["Date can't take three arguments", "getMonth returns a string", "2024 isn't a leap year"],
    "Month 1 is February. The 30th overflows into March. Validate the inputs yourself.",
    "No error is raised for an impossible date. Why?"],
  ["medium", "bug", JAVA,
`String s = null;
if (s.equals("yes")) {
    System.out.println("ok");
}`,
    "Calling a method on null throws NullPointerException; use \"yes\".equals(s)",
    ["equals is case-insensitive", "Strings can't be null", "if needs parentheses inside"],
    "Putting the literal first is null-safe. Objects.equals(a, b) also works.",
    "This crashes with NullPointerException. How do you fix it?"],
  ["medium", "bug", JAVA,
`List<Integer> list = new ArrayList<>(List.of(10, 20, 30));
list.remove(10);`,
    "remove(int) removes by index, so index 10 is out of bounds; use remove(Integer.valueOf(10))",
    ["List.of creates a mutable list", "remove needs a String", "ArrayList can't hold Integer"],
    "The overloads are remove(int index) and remove(Object o).",
    "This throws IndexOutOfBoundsException. Why?"],
  ["medium", "bug", JAVA,
`Map<String, Integer> counts = new HashMap<>();
for (String w : words) {
    counts.put(w, counts.get(w) + 1);
}`,
    "get returns null for new words, and unboxing null throws NullPointerException; use merge or getOrDefault",
    ["HashMap can't store Integer", "put returns void", "for-each can't iterate words"],
    "Use counts.merge(w, 1, Integer::sum).",
    "This crashes on the first word. Why?"],
  ["medium", "bug", JAVA,
`double price = 0.1 + 0.2;
if (price == 0.3) {
    applyDiscount();
}`,
    "Floating-point rounding makes price 0.30000000000000004; use BigDecimal or a tolerance",
    ["double can't hold 0.3", "== can't compare primitives", "applyDiscount must be static"],
    "Use BigDecimal for money.",
    "applyDiscount() never runs. Why?"],
  ["medium", "bug", JAVA,
`public class Box {
    private int size;
    public Box(int size) {
        size = size;
    }
}`,
    "The parameter shadows the field, so this assigns it to itself; use this.size = size",
    ["Constructors can't take parameters", "private fields can't be set", "int must be Integer"],
    "The field stays 0. IDEs flag this as a self-assignment.",
    "new Box(5).size is 0. Why?"],
  ["medium", "bug", JAVA,
`String result = "";
for (int i = 0; i < 100000; i++) {
    result += i;
}`,
    "String concatenation in a loop copies the whole string each time (O(n²)); use StringBuilder",
    ["Strings can't hold numbers", "+= doesn't compile for String", "The loop never ends"],
    "Strings are immutable, so each += allocates a new string.",
    "This is extremely slow. Why?"],
  ["medium", "bug", CPP,
`std::string name = "Ada";
const char* p = (name + "!").c_str();
std::cout << p;`,
    "p points into a temporary string that is destroyed at the end of the statement",
    ["c_str returns an int", "+ can't concatenate std::string", "cout can't print const char*"],
    "This is a dangling pointer and undefined behavior. Keep the string alive in a variable.",
    "This sometimes prints garbage. Why?"],
  ["medium", "bug", CPP,
`void addOne(std::vector<int> v) {
    v.push_back(1);
}
// addOne(nums); nums is unchanged`,
    "v is passed by value (a copy); take std::vector<int>& to modify the caller's vector",
    ["push_back needs an index", "vectors can't grow", "void functions can't modify anything"],
    "It is also an expensive copy for large vectors.",
    "Why doesn't nums change?"],
  ["medium", "bug", CPP,
`int* data = new int[100];
// ... use data ...
delete data;`,
    "Arrays allocated with new[] must be freed with delete[]",
    ["new can't allocate arrays", "delete must come before use", "int* can't hold arrays"],
    "Mismatched delete is undefined behavior. Prefer std::vector or std::unique_ptr<int[]>.",
    "What's wrong with how this memory is freed?"],
  ["medium", "bug", CPP,
`int a = 50000, b = 50000;
long long product = a * b;`,
    "a * b is computed in int and overflows before widening; cast first: (long long)a * b",
    ["long long can't hold 2.5 billion", "int can't hold 50000", "* isn't defined for int"],
    "Signed overflow is undefined behavior.",
    "product isn't 2,500,000,000. Why?"],
  ["medium", "bug", CPP,
`std::vector<int> v = {1, 2, 3};
for (int x : v) {
    x *= 2;
}`,
    "x is a copy of each element; use int& x to modify the vector",
    ["Range-for can't modify anything", "*= isn't valid on int", "v must be const"],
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
    "The check and the update aren't atomic, so both threads can pass the check and overdraw",
    ["global can't be used with threads", "Threads can't take args", "-= is atomic so it's safe"],
    "This is a race condition. Protect the check-and-update with a threading.Lock.",
    "Sometimes balance ends at −60. Why?"],
  ["hard", "bug", PY,
`import asyncio

async def fetch_all(urls):
    results = []
    for u in urls:
        results.append(await fetch(u))
    return results`,
    "Each request is awaited before the next starts; use asyncio.gather to run them concurrently",
    ["await can't be used in loops", "append doesn't work with await", "async functions can't return lists"],
    "Awaiting inside the loop serializes the requests. asyncio.gather(*(fetch(u) for u in urls)) runs them concurrently.",
    "This async code is as slow as synchronous code. Why?"],
  ["hard", "bug", PY,
`def get_user(id, cache={}):
    if id not in cache:
        cache[id] = db.load(id)
    return cache[id]`,
    "The shared default dict is an unbounded, never-invalidated global cache, so it serves stale users and leaks memory",
    ["dicts can't be defaults", "'not in' doesn't work on dicts", "db.load must be awaited"],
    "Use functools.lru_cache(maxsize=…) or an explicit cache with expiry.",
    "User updates never show up, and memory keeps growing. Why?"],
  ["hard", "bug", PY,
`import os
def read_config(name):
    path = "/srv/configs/" + name
    return open(path).read()`,
    "Path traversal: name like '../../etc/passwd' escapes the folder; validate and resolve the path",
    ["open needs a mode", "+ can't join paths", "read() returns bytes"],
    "Resolve the path and check that it is still inside the base directory.",
    "What's the security bug?"],
  ["hard", "bug", PY,
`query = "SELECT * FROM users WHERE name = '" + name + "'"
cursor.execute(query)`,
    "SQL injection: build the query with parameters, cursor.execute(sql, (name,))",
    ["SELECT * is invalid", "Strings can't be concatenated in Python", "execute needs a commit"],
    "A name like x' OR '1'='1 changes the query's logic.",
    "What's the security bug?"],
  ["hard", "bug", PY,
`def chunks(items, size):
    for i in range(0, len(items), size):
        yield items[i:i + size - 1]`,
    "The slice end is off by one, so each chunk loses its last element; use items[i:i + size]",
    ["range can't take a step", "yield must be return", "size must be even"],
    "Slice ends are already exclusive.",
    "chunks([1, 2, 3, 4], 2) yields [1] and [3]. Why?"],
  ["hard", "bug", PY,
`def is_prime(n):
    for d in range(2, int(n ** 0.5)):
        if n % d == 0:
            return False
    return n > 1`,
    "The range stops before √n, so perfect squares like 9 or 25 are reported prime; use int(n ** 0.5) + 1",
    ["** can't take fractions", "n % d is backwards", "It should start at 1"],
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
    "Leftover elements are never added; append a[i:] and b[j:] after the loop",
    ["<= should be <", "i and j must start at 1", "result should be a tuple"],
    "When one list runs out, the rest of the other is dropped.",
    "merge([1, 5], [2]) returns [1, 2]. Why?"],
  ["hard", "bug", JS,
`let cache = {};
function memo(key, compute) {
  if (!cache[key]) cache[key] = compute();
  return cache[key];
}`,
    "Falsy results (0, '', false) are never cached, so they're recomputed every time; check 'key in cache'",
    ["Objects can't be caches", "compute must be async", "let should be var"],
    "Use a Map with cache.has(key).",
    "Expensive calls that return 0 run every time. Why?"],
  ["hard", "bug", JS,
`element.innerHTML = "<p>Hello, " + userComment + "</p>";`,
    "XSS: user input is inserted as HTML; use textContent or escape it",
    ["innerHTML is read-only", "+ can't build HTML", "p tags must be closed with />"],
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
    "sleep isn't awaited, so the retries fire immediately with no delay",
    ["catch must name the error", "for loops can't contain await", "setTimeout returns a promise already"],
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
    "t is declared inside the returned function, so each call gets a fresh t and never clears the previous timer",
    ["clearTimeout can't take undefined", "Arrow functions can't use setTimeout", "args must be an array"],
    "Move let t outside, into the closure.",
    "The debounced function fires on every call. Why?"],
  ["hard", "bug", JS,
`const items = [{ id: 2 }, { id: 10 }, { id: 1 }];
items.sort((a, b) => a.id > b.id ? 1 : 0);`,
    "The comparator never returns a negative number, so it isn't a consistent ordering; use a.id - b.id",
    ["sort can't take objects", "Ternaries aren't allowed in comparators", "ids must be strings"],
    "Comparators must return negative, zero or positive consistently.",
    "The order is unreliable. Why?"],
  ["hard", "bug", JS,
`app.get("/user", async (req, res) => {
  const user = await db.find(req.query.id);
  res.json(user);
});`,
    "A rejected db.find isn't handled, which (in Express 4) leaves the request hanging or crashes; wrap it in try/catch",
    ["res.json needs await", "req.query is a promise", "Arrow functions can't be route handlers"],
    "Express 4 doesn't catch async errors. Express 5 does.",
    "When the database fails, requests hang. Why?"],
  ["hard", "bug", JS,
`const counts = {};
for (const word of text.split(" ")) {
  counts[word] = (counts[word] || 0) + 1;
}
// text contains the word "constructor"`,
    "A plain object inherits 'constructor' from Object.prototype, so the count becomes garbage; use a Map or Object.create(null)",
    ["split can't take a space", "|| doesn't work with numbers", "for...of can't iterate arrays"],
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
    "Lazy initialization isn't thread-safe, so two threads may create two instances",
    ["static fields can't be private", "Constructors must be public", "null can't be compared"],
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
    "If process throws, close never runs and the file handle leaks; use try-with-resources",
    ["FileInputStream can't throw", "catch must come before try", "close() is automatic"],
    "Write try (var in = new FileInputStream(path)) { ... }.",
    "Files stay open after errors. Why?"],
  ["hard", "bug", JAVA,
`boolean running = true;
// thread A: while (running) { work(); }
// thread B: running = false;`,
    "Without volatile (or synchronization), thread A may never see the update",
    ["boolean can't be shared", "while needs a body", "Threads can't read fields"],
    "The JIT can hoist the read out of the loop. Mark it volatile or use AtomicBoolean.",
    "Thread A sometimes never stops. Why?"],
  ["hard", "bug", JAVA,
`Set<List<Integer>> seen = new HashSet<>();
List<Integer> key = new ArrayList<>(List.of(1, 2));
seen.add(key);
key.add(3);
System.out.println(seen.contains(key));`,
    "The key was mutated after insertion, which changed its hashCode, so the set can't find it",
    ["Lists can't be set elements", "contains compares references", "List.of is immutable so add fails"],
    "Never mutate objects while they are used as hash keys. Use immutable keys.",
    "This prints false. Why?"],
  ["hard", "bug", CPP,
`std::vector<int> v = {1, 2, 3};
int& first = v[0];
v.push_back(4);
std::cout << first;`,
    "push_back may reallocate, which leaves 'first' as a dangling reference",
    ["References can't bind to vector elements", "push_back takes two arguments", "cout can't print references"],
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
    "The default copy shares the pointer, so both destructors free it (a double free); follow the rule of three/five",
    ["Constructors can't use initializer lists", "delete[] is wrong for char", "Classes can't hold pointers"],
    "Define a copy constructor and assignment, or use std::vector<char> / std::unique_ptr.",
    "This crashes when the program ends. Why?"],
  ["hard", "bug", CPP,
`std::string s = "hello";
if (s.find("z") >= 0) {
    std::cout << "found";
}`,
    "find returns size_t (unsigned), which is always ≥ 0; compare against std::string::npos",
    ["find returns bool", "Strings can't be searched", ">= is invalid for strings"],
    "When nothing is found, find returns npos, a huge unsigned value.",
    "'found' is always printed. Why?"],
  ["hard", "bug", CPP,
`std::map<std::string, int> ages;
if (ages["bob"] > 30) {
    std::cout << "senior";
}
std::cout << ages.size();  // prints 1`,
    "operator[] inserts a default entry for missing keys; use find or count to look it up",
    ["map can't use string keys", "size() counts capacity", "> can't compare map values"],
    "Use ages.find(\"bob\") != ages.end(), or contains() in C++20.",
    "Why does the map have one entry after only reading?"],
  ["hard", "bug", CPP,
`int counter = 0;
void work() { for (int i = 0; i < 100000; i++) counter++; }
// std::thread t1(work), t2(work); t1.join(); t2.join();`,
    "There is a data race on counter, so increments are lost; use std::atomic<int> or a mutex",
    ["Threads can't call functions", "int overflows at 200000", "join() runs the threads twice"],
    "Unsynchronized concurrent writes are undefined behavior.",
    "The final counter is usually below 200000. Why?"],
];
