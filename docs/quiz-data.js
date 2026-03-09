const QUIZ_DATA = {
 "parts": [
  {
   "index": 1,
   "title": "Basics & Syntax",
   "range": "Q1–Q100",
   "count": 100
  },
  {
   "index": 2,
   "title": "Slices, Maps & Data Structures",
   "range": "Q101–Q200",
   "count": 100
  },
  {
   "index": 3,
   "title": "Goroutines, Channels & Concurrency",
   "range": "Q201–Q300",
   "count": 100
  },
  {
   "index": 4,
   "title": "Interfaces, Types & Generics",
   "range": "Q301–Q400",
   "count": 100
  },
  {
   "index": 5,
   "title": "Error Handling & Testing",
   "range": "Q401–Q500",
   "count": 100
  },
  {
   "index": 6,
   "title": "Standard Library & I/O",
   "range": "Q501–Q600",
   "count": 100
  },
  {
   "index": 7,
   "title": "Web, HTTP & Networking",
   "range": "Q601–Q700",
   "count": 100
  },
  {
   "index": 8,
   "title": "Performance & Profiling",
   "range": "Q701–Q800",
   "count": 100
  },
  {
   "index": 9,
   "title": "Generics, Reflection & Advanced",
   "range": "Q801–Q900",
   "count": 100
  },
  {
   "index": 10,
   "title": "Design Patterns, Architecture & Ecosystem",
   "range": "Q901–Q1000",
   "count": 100
  }
 ],
 "questions": [
  {
   "id": 1,
   "question": "What is Go primarily designed for?",
   "options": {
    "A": "Web development only",
    "B": "Systems programming with simplicity, safety, and performance",
    "C": "Machine learning",
    "D": "Mobile development"
   },
   "correct": "B",
   "explanation": "Go is designed for systems programming with a focus on simplicity, readability, and efficient concurrency.",
   "part": 1
  },
  {
   "id": 2,
   "question": "Who created Go?",
   "options": {
    "A": "Microsoft",
    "B": "Facebook",
    "C": "Google (Robert Griesemer, Rob Pike, Ken Thompson)",
    "D": "Amazon"
   },
   "correct": "C",
   "explanation": "Go was created at Google in 2009 by Robert Griesemer, Rob Pike, and Ken Thompson.",
   "part": 1
  },
  {
   "id": 3,
   "question": "What year was Go first released?",
   "options": {
    "A": "2007",
    "B": "2009",
    "C": "2011",
    "D": "2013"
   },
   "correct": "B",
   "explanation": "Go was first announced in 2009 and Go 1.0 was released in March 2012.",
   "part": 1
  },
  {
   "id": 4,
   "question": "What does `go run main.go` do?",
   "options": {
    "A": "Only compiles the program",
    "B": "Compiles and runs in one step",
    "C": "Only runs a pre-compiled binary",
    "D": "Installs the program"
   },
   "correct": "B",
   "explanation": "`go run` compiles and executes Go source files in a single step without producing a binary.",
   "part": 1
  },
  {
   "id": 5,
   "question": "What is the correct way to declare a variable in Go?",
   "options": {
    "A": "var x = 5 or x := 5",
    "B": "int x = 5",
    "C": "let x = 5",
    "D": "dim x as int = 5"
   },
   "correct": "A",
   "explanation": "Go uses `var x = 5` for package/function scope, and `:=` for short declaration inside functions.",
   "part": 1
  },
  {
   "id": 6,
   "question": "What is the zero value of an `int` in Go?",
   "options": {
    "A": "nil",
    "B": "undefined",
    "C": "0",
    "D": "-1"
   },
   "correct": "C",
   "explanation": "Go initializes all variables to their zero value. For numeric types, the zero value is 0.",
   "part": 1
  },
  {
   "id": 7,
   "question": "What is the zero value of a `bool` in Go?",
   "options": {
    "A": "true",
    "B": "false",
    "C": "nil",
    "D": "0"
   },
   "correct": "B",
   "explanation": "The zero value of bool is false.",
   "part": 1
  },
  {
   "id": 8,
   "question": "What is the zero value of a `string` in Go?",
   "options": {
    "A": "nil",
    "B": "\"null\"",
    "C": "\"\"",
    "D": "\" \""
   },
   "correct": "C",
   "explanation": "The zero value of string is \"\" (empty string).",
   "part": 1
  },
  {
   "id": 9,
   "question": "Which statement about Go's type system is true?",
   "options": {
    "A": "Go has implicit type conversions",
    "B": "Go has no type conversions",
    "C": "Go requires explicit type conversions",
    "D": "Go uses duck typing for all types"
   },
   "correct": "C",
   "explanation": "Go does NOT allow implicit type conversions. All conversions must be explicit: `float64(x)`.",
   "part": 1
  },
  {
   "id": 10,
   "question": "What does `fmt.Printf(\"%T\", x)` print?",
   "options": {
    "A": "The value of x",
    "B": "The type of x",
    "C": "The address of x",
    "D": "The size of x"
   },
   "correct": "B",
   "explanation": "`%T` is the type format verb — it prints the Go type of the value.",
   "part": 1
  },
  {
   "id": 11,
   "question": "Which is a valid short variable declaration?",
   "options": {
    "A": "x := 5",
    "B": "x = 5",
    "C": "var x := 5",
    "D": "short x = 5"
   },
   "correct": "A",
   "explanation": "`:=` is Go's short variable declaration, usable only inside functions.",
   "part": 1
  },
  {
   "id": 12,
   "question": "What happens if you declare a variable but don't use it in Go?",
   "options": {
    "A": "A warning is printed",
    "B": "The program compiles but prints a warning",
    "C": "A compile error occurs",
    "D": "The variable is garbage collected"
   },
   "correct": "C",
   "explanation": "Go produces a compile error for unused variables: 'declared and not used'.",
   "part": 1
  },
  {
   "id": 13,
   "question": "What does `iota` represent in Go?",
   "options": {
    "A": "An infinite loop marker",
    "B": "An auto-incrementing integer constant within a const block",
    "C": "A nil value",
    "D": "The last element of a slice"
   },
   "correct": "B",
   "explanation": "`iota` is a pre-declared identifier representing successive untyped integer constants within a const block.",
   "part": 1
  },
  {
   "id": 14,
   "question": "Which of these is a valid constant declaration?",
   "options": {
    "A": "const x = 3.14",
    "B": "const x := 3.14",
    "C": "const var x = 3.14",
    "D": "constant x = 3.14"
   },
   "correct": "A",
   "explanation": "Constants use `const` keyword without `:=`. They must be compile-time values.",
   "part": 1
  },
  {
   "id": 15,
   "question": "What is the result of `7 / 2` in Go with integer types?",
   "options": {
    "A": "3.5",
    "B": "3",
    "C": "4",
    "D": "Compile error"
   },
   "correct": "B",
   "explanation": "Integer division truncates toward zero. `7 / 2 = 3` (not 3.5).",
   "part": 1
  },
  {
   "id": 16,
   "question": "How do you convert `int` to `float64` in Go?",
   "options": {
    "A": "(float64)x",
    "B": "float64(x)",
    "C": "x.toFloat64()",
    "D": "cast<float64>(x)"
   },
   "correct": "B",
   "explanation": "Go uses T(v) conversion syntax: `float64(x)`.",
   "part": 1
  },
  {
   "id": 17,
   "question": "What does `byte` represent in Go?",
   "options": {
    "A": "uint16",
    "B": "int8",
    "C": "uint8",
    "D": "int16"
   },
   "correct": "C",
   "explanation": "`byte` is an alias for `uint8` (unsigned 8-bit integer, values 0-255).",
   "part": 1
  },
  {
   "id": 18,
   "question": "What does `rune` represent in Go?",
   "options": {
    "A": "uint8",
    "B": "int32",
    "C": "int64",
    "D": "string"
   },
   "correct": "B",
   "explanation": "`rune` is an alias for `int32`, representing a Unicode code point.",
   "part": 1
  },
  {
   "id": 19,
   "question": "Which format verb prints a value in binary?",
   "options": {
    "A": "%b",
    "B": "%B",
    "C": "%bin",
    "D": "%2"
   },
   "correct": "A",
   "explanation": "`%b` formats an integer in binary representation.",
   "part": 1
  },
  {
   "id": 20,
   "question": "What is `fmt.Sprintf` used for?",
   "options": {
    "A": "Print to stderr",
    "B": "Print formatted output and return it as a string",
    "C": "Scan from stdin",
    "D": "Write to a file"
   },
   "correct": "B",
   "explanation": "`fmt.Sprintf` formats a string and returns it without printing.",
   "part": 1
  },
  {
   "id": 21,
   "question": "How do you create a multiline string in Go?",
   "options": {
    "A": "Using single quotes",
    "B": "Using backtick (`)",
    "C": "Using triple double quotes",
    "D": "Using the \\n escape only"
   },
   "correct": "B",
   "explanation": "Raw string literals (backticks) can span multiple lines without escape sequences.",
   "part": 1
  },
  {
   "id": 22,
   "question": "What does `len(s)` return for a string?",
   "options": {
    "A": "Number of Unicode characters",
    "B": "Number of bytes",
    "C": "Number of words",
    "D": "Number of lines"
   },
   "correct": "B",
   "explanation": "`len(s)` returns the number of bytes, not characters. Use `len([]rune(s))` for character count.",
   "part": 1
  },
  {
   "id": 23,
   "question": "How do you iterate over Unicode characters in a string?",
   "options": {
    "A": "for i := 0; i < len(s); i++",
    "B": "for i, c := range s",
    "C": "for _, b := range []byte(s)",
    "D": "for c in s"
   },
   "correct": "B",
   "explanation": "`range` over a string iterates over Unicode runes (code points), not bytes.",
   "part": 1
  },
  {
   "id": 24,
   "question": "What package is used for string manipulation?",
   "options": {
    "A": "str",
    "B": "string",
    "C": "strings",
    "D": "text"
   },
   "correct": "C",
   "explanation": "The `strings` package provides functions for string manipulation: Contains, Split, Join, etc.",
   "part": 1
  },
  {
   "id": 25,
   "question": "Which function converts an integer to a string in Go?",
   "options": {
    "A": "string(n)",
    "B": "str(n)",
    "C": "strconv.Itoa(n)",
    "D": "n.ToString()"
   },
   "correct": "C",
   "explanation": "`strconv.Itoa(n)` converts an int to its string representation. `string(n)` converts a rune value!",
   "part": 1
  },
  {
   "id": 26,
   "question": "What does `strings.Builder` provide?",
   "options": {
    "A": "A way to parse strings",
    "B": "Efficient string concatenation",
    "C": "String encryption",
    "D": "String comparison"
   },
   "correct": "B",
   "explanation": "`strings.Builder` provides O(n) string building, avoiding the O(n²) overhead of `+=` concatenation.",
   "part": 1
  },
  {
   "id": 27,
   "question": "What is a variadic function in Go?",
   "options": {
    "A": "A function with variable return types",
    "B": "A function that accepts a variable number of arguments",
    "C": "A function with optional parameters",
    "D": "A recursive function"
   },
   "correct": "B",
   "explanation": "Variadic functions use `...T` syntax to accept any number of arguments: `func sum(nums ...int) int`.",
   "part": 1
  },
  {
   "id": 28,
   "question": "How do you pass a slice to a variadic function?",
   "options": {
    "A": "f(slice)",
    "B": "f(slice...)",
    "C": "f(*slice)",
    "D": "f(&slice)"
   },
   "correct": "B",
   "explanation": "Use `...` to unpack a slice into variadic arguments: `f(mySlice...)`.",
   "part": 1
  },
  {
   "id": 29,
   "question": "What does `defer` do in Go?",
   "options": {
    "A": "Delays compilation",
    "B": "Schedules a function to run when the surrounding function returns",
    "C": "Creates a goroutine",
    "D": "Pauses execution for a time period"
   },
   "correct": "B",
   "explanation": "`defer` schedules the function to execute when the enclosing function returns (in LIFO order).",
   "part": 1
  },
  {
   "id": 30,
   "question": "What order do deferred functions execute?",
   "options": {
    "A": "FIFO (first in, first out)",
    "B": "LIFO (last in, first out)",
    "C": "Random order",
    "D": "Alphabetical order"
   },
   "correct": "B",
   "explanation": "Deferred calls execute in LIFO (last in, first out) order — like a stack.",
   "part": 1
  },
  {
   "id": 31,
   "question": "Which is NOT a built-in Go type?",
   "options": {
    "A": "int",
    "B": "float64",
    "C": "string",
    "D": "char"
   },
   "correct": "D",
   "explanation": "Go has no `char` type. Characters are represented as `byte` (uint8) or `rune` (int32).",
   "part": 1
  },
  {
   "id": 32,
   "question": "What is the default type for an integer literal in Go?",
   "options": {
    "A": "int8",
    "B": "int16",
    "C": "int",
    "D": "int64"
   },
   "correct": "C",
   "explanation": "Untyped integer constants default to `int` when assigned to a variable without explicit type.",
   "part": 1
  },
  {
   "id": 33,
   "question": "What is the default type for a floating-point literal?",
   "options": {
    "A": "float32",
    "B": "float64",
    "C": "double",
    "D": "decimal"
   },
   "correct": "B",
   "explanation": "Untyped floating-point constants default to `float64`.",
   "part": 1
  },
  {
   "id": 34,
   "question": "How do you declare a constant block with iota for weekdays?",
   "options": {
    "A": "const Mon, Tue, Wed = 1, 2, 3",
    "B": "const (Mon = iota+1; Tue; Wed)",
    "C": "const Mon = 1; const Tue = 2",
    "D": "enum Day { Mon, Tue, Wed }"
   },
   "correct": "B",
   "explanation": "Use a const block with `iota`: `const (Mon = iota+1; Tue; Wed)` gives Mon=1, Tue=2, Wed=3.",
   "part": 1
  },
  {
   "id": 35,
   "question": "Which function reads a line from stdin in Go?",
   "options": {
    "A": "fmt.Scanln",
    "B": "os.ReadLine",
    "C": "stdin.ReadLine",
    "D": "input.Read"
   },
   "correct": "A",
   "explanation": "`fmt.Scanln` reads space-separated values from stdin. `bufio.NewReader(os.Stdin).ReadString('\\n')` reads a full line.",
   "part": 1
  },
  {
   "id": 36,
   "question": "What is the `_` blank identifier used for?",
   "options": {
    "A": "Private variable prefix",
    "B": "Ignore a value",
    "C": "Pointer dereference",
    "D": "String concatenation"
   },
   "correct": "B",
   "explanation": "The blank identifier `_` discards a value: `_, err := f()` ignores the first return value.",
   "part": 1
  },
  {
   "id": 37,
   "question": "What does `%v` do in fmt verbs?",
   "options": {
    "A": "Prints verbose debug info",
    "B": "Prints the default format for the value",
    "C": "Prints the version",
    "D": "Prints void"
   },
   "correct": "B",
   "explanation": "`%v` uses the default format for the value. `%+v` includes field names for structs.",
   "part": 1
  },
  {
   "id": 38,
   "question": "Which is the correct way to use `fmt.Errorf` to wrap an error?",
   "options": {
    "A": "fmt.Errorf(\"msg: %v\", err)",
    "B": "fmt.Errorf(\"msg: %w\", err)",
    "C": "fmt.Error(\"msg\", err)",
    "D": "errors.Wrap(\"msg\", err)"
   },
   "correct": "B",
   "explanation": "`%w` wraps the error, allowing `errors.Is` and `errors.As` to unwrap it. `%v` just formats it as a string.",
   "part": 1
  },
  {
   "id": 39,
   "question": "What does `os.Args` contain?",
   "options": {
    "A": "Environment variables",
    "B": "Command-line arguments (Args[0] = program name)",
    "C": "Standard library paths",
    "D": "Build flags"
   },
   "correct": "B",
   "explanation": "`os.Args` is a slice of strings: `os.Args[0]` is the program name, `os.Args[1:]` are the user arguments.",
   "part": 1
  },
  {
   "id": 40,
   "question": "Which package do you use for formatting time in Go?",
   "options": {
    "A": "datetime",
    "B": "time",
    "C": "date",
    "D": "chrono"
   },
   "correct": "B",
   "explanation": "The `time` package provides time formatting, parsing, and arithmetic.",
   "part": 1
  },
  {
   "id": 41,
   "question": "What is Go's reference time used for formatting?",
   "options": {
    "A": "January 1, 2000",
    "B": "January 2, 2006 15:04:05 MST",
    "C": "December 31, 1999",
    "D": "January 1, 1970"
   },
   "correct": "B",
   "explanation": "Go's reference time is Mon Jan 2 15:04:05 MST 2006. Use this as a template when formatting/parsing.",
   "part": 1
  },
  {
   "id": 42,
   "question": "What does `make([]int, 5, 10)` create?",
   "options": {
    "A": "A slice of 10 ints",
    "B": "An array of 5 ints",
    "C": "A slice of 5 ints with capacity 10",
    "D": "A map with 5 keys"
   },
   "correct": "C",
   "explanation": "`make([]int, 5, 10)` creates a slice with length 5 and capacity 10.",
   "part": 1
  },
  {
   "id": 43,
   "question": "What is the difference between `new(T)` and `make(T)`?",
   "options": {
    "A": "No difference",
    "B": "new returns zeroed *T; make initializes slices/maps/channels",
    "C": "make returns a pointer; new does not",
    "D": "new is for structs only"
   },
   "correct": "B",
   "explanation": "`new(T)` allocates zeroed memory and returns `*T`. `make` is only for slices, maps, and channels.",
   "part": 1
  },
  {
   "id": 44,
   "question": "How do you add an element to a slice?",
   "options": {
    "A": "slice.add(x)",
    "B": "slice.push(x)",
    "C": "slice = append(slice, x)",
    "D": "slice[len(slice)] = x"
   },
   "correct": "C",
   "explanation": "`append` returns a new (or reallocated) slice. Always capture: `s = append(s, x)`.",
   "part": 1
  },
  {
   "id": 45,
   "question": "What does `copy(dst, src)` return?",
   "options": {
    "A": "A new copy of dst",
    "B": "The number of elements copied",
    "C": "An error if lengths differ",
    "D": "Nothing"
   },
   "correct": "B",
   "explanation": "`copy` returns the number of elements actually copied (minimum of len(dst) and len(src)).",
   "part": 1
  },
  {
   "id": 46,
   "question": "What happens when you read from a closed channel?",
   "options": {
    "A": "Panic",
    "B": "Returns zero value and false",
    "C": "Blocks forever",
    "D": "Returns an error"
   },
   "correct": "B",
   "explanation": "Reading from a closed channel returns the zero value immediately. Use `v, ok := <-ch` to detect.",
   "part": 1
  },
  {
   "id": 47,
   "question": "What happens when you write to a closed channel?",
   "options": {
    "A": "The write is ignored",
    "B": "Panic",
    "C": "Returns an error",
    "D": "Blocks until someone reads"
   },
   "correct": "B",
   "explanation": "Writing to a closed channel panics. Only the sender should close a channel.",
   "part": 1
  },
  {
   "id": 48,
   "question": "What does `go` keyword do?",
   "options": {
    "A": "Imports a package",
    "B": "Starts a new goroutine",
    "C": "Declares a goto label",
    "D": "Creates a generator"
   },
   "correct": "B",
   "explanation": "`go f()` starts function `f` in a new goroutine, running concurrently.",
   "part": 1
  },
  {
   "id": 49,
   "question": "What is a goroutine?",
   "options": {
    "A": "An OS thread",
    "B": "A lightweight thread managed by the Go runtime",
    "C": "A coroutine",
    "D": "A process"
   },
   "correct": "B",
   "explanation": "Goroutines are lightweight threads (start ~2KB stack) multiplexed over OS threads by the Go scheduler.",
   "part": 1
  },
  {
   "id": 50,
   "question": "What is GOMAXPROCS?",
   "options": {
    "A": "Max goroutines allowed",
    "B": "Number of OS threads for parallel Go code execution",
    "C": "Max memory for Go program",
    "D": "Number of CPUs to ignore"
   },
   "correct": "B",
   "explanation": "GOMAXPROCS sets how many OS threads can execute Go code in parallel (default: number of CPU cores).",
   "part": 1
  },
  {
   "id": 51,
   "question": "What is the `select` statement used for?",
   "options": {
    "A": "SQL-like queries",
    "B": "Waiting on multiple channel operations",
    "C": "Switch with channels",
    "D": "Selecting goroutines to run"
   },
   "correct": "B",
   "explanation": "`select` blocks until one of its cases can proceed, then executes that case. Random if multiple are ready.",
   "part": 1
  },
  {
   "id": 52,
   "question": "How do you make a non-blocking channel receive?",
   "options": {
    "A": "Use try-receive syntax",
    "B": "Use select with a default case",
    "C": "Use make with nonblock=true",
    "D": "Use async receive"
   },
   "correct": "B",
   "explanation": "A `select` with a `default` case executes the default if no channel is immediately ready.",
   "part": 1
  },
  {
   "id": 53,
   "question": "What is `interface{}` (or `any`) in Go?",
   "options": {
    "A": "A type with no methods",
    "B": "The empty interface — satisfied by any type",
    "C": "A generic placeholder",
    "D": "An abstract class"
   },
   "correct": "B",
   "explanation": "The empty interface `interface{}` (alias: `any`) has no methods and is satisfied by every Go type.",
   "part": 1
  },
  {
   "id": 54,
   "question": "How is an interface implemented in Go?",
   "options": {
    "A": "With `implements` keyword",
    "B": "By inheriting from the interface",
    "C": "Implicitly — by implementing all methods",
    "D": "With `@Override`"
   },
   "correct": "C",
   "explanation": "Go uses implicit interface satisfaction. Any type that has all the interface's methods satisfies it.",
   "part": 1
  },
  {
   "id": 55,
   "question": "What is a type assertion?",
   "options": {
    "A": "Checking a variable's value",
    "B": "Extracting the concrete type from an interface value",
    "C": "Casting a pointer",
    "D": "A compile-time type check"
   },
   "correct": "B",
   "explanation": "Type assertion `x.(T)` extracts the concrete value of type T from an interface. Use `x, ok := i.(T)`.",
   "part": 1
  },
  {
   "id": 56,
   "question": "What is a type switch?",
   "options": {
    "A": "switch statement for generic types",
    "B": "A switch using i.(type) to match interface's concrete type",
    "C": "A switch that auto-converts types",
    "D": "An enum switch"
   },
   "correct": "B",
   "explanation": "`switch v := i.(type)` matches the dynamic type of an interface value.",
   "part": 1
  },
  {
   "id": 57,
   "question": "Which interface allows custom string representation?",
   "options": {
    "A": "fmt.Formatter",
    "B": "fmt.Stringer",
    "C": "fmt.Printer",
    "D": "fmt.Stringable"
   },
   "correct": "B",
   "explanation": "`fmt.Stringer` has one method: `String() string`. Implement it to control how a type is printed.",
   "part": 1
  },
  {
   "id": 58,
   "question": "What does `panic` do in Go?",
   "options": {
    "A": "Exits the program with code 1",
    "B": "Logs an error",
    "C": "Stops normal execution and begins unwinding the stack",
    "D": "Throws an exception"
   },
   "correct": "C",
   "explanation": "`panic` stops normal execution, runs deferred functions, then terminates the program (unless recovered).",
   "part": 1
  },
  {
   "id": 59,
   "question": "How do you catch a panic?",
   "options": {
    "A": "try/catch block",
    "B": "recover() inside a deferred function",
    "C": "os.Catch()",
    "D": "errors.Recover()"
   },
   "correct": "B",
   "explanation": "`recover()` called inside a `defer`red function catches a panic and returns the panic value.",
   "part": 1
  },
  {
   "id": 60,
   "question": "What does `errors.New(\"msg\")` return?",
   "options": {
    "A": "A string",
    "B": "A *errors.errorString implementing the error interface",
    "C": "nil",
    "D": "An exception"
   },
   "correct": "B",
   "explanation": "`errors.New` returns a value implementing the `error` interface with the given message.",
   "part": 1
  },
  {
   "id": 61,
   "question": "What does `errors.Is(err, target)` do?",
   "options": {
    "A": "Checks if err is not nil",
    "B": "Compares err == target by value",
    "C": "Checks if target appears anywhere in err's error chain",
    "D": "Unwraps one level of err"
   },
   "correct": "C",
   "explanation": "`errors.Is` walks the entire error chain (via Unwrap) checking for the target error.",
   "part": 1
  },
  {
   "id": 62,
   "question": "What does `errors.As(err, &target)` do?",
   "options": {
    "A": "Assigns err to target",
    "B": "Finds the first error in the chain that matches target's type and sets target",
    "C": "Type asserts err",
    "D": "Converts err to string"
   },
   "correct": "B",
   "explanation": "`errors.As` finds the first error in the chain assignable to target's type and sets target.",
   "part": 1
  },
  {
   "id": 63,
   "question": "What does `fmt.Errorf(\"...: %w\", err)` do differently than `%v`?",
   "options": {
    "A": "Nothing different",
    "B": "Creates an error that wraps the original, making it unwrappable",
    "C": "Adds stack trace",
    "D": "Prints to stderr"
   },
   "correct": "B",
   "explanation": "`%w` wraps the error so `errors.Is`/`errors.As` can find it in the chain. `%v` just embeds the string.",
   "part": 1
  },
  {
   "id": 64,
   "question": "What is the `error` type in Go?",
   "options": {
    "A": "A struct",
    "B": "An interface with a single method: Error() string",
    "C": "A class",
    "D": "A built-in keyword"
   },
   "correct": "B",
   "explanation": "`error` is a built-in interface: `type error interface { Error() string }`.",
   "part": 1
  },
  {
   "id": 65,
   "question": "How do you check if a file exists in Go?",
   "options": {
    "A": "os.Exists(path)",
    "B": "Use os.Stat(path) and check the error",
    "C": "filepath.Exists(path)",
    "D": "io.FileExists(path)"
   },
   "correct": "B",
   "explanation": "Use `_, err := os.Stat(path); if errors.Is(err, os.ErrNotExist) { ... }`.",
   "part": 1
  },
  {
   "id": 66,
   "question": "What does `os.Open` do?",
   "options": {
    "A": "Creates or truncates a file",
    "B": "Opens a file for reading only",
    "C": "Opens a file for reading and writing",
    "D": "Opens a network connection"
   },
   "correct": "B",
   "explanation": "`os.Open` opens a file for reading only. Use `os.Create` or `os.OpenFile` for writing.",
   "part": 1
  },
  {
   "id": 67,
   "question": "What is the purpose of `defer f.Close()`?",
   "options": {
    "A": "Close the file when it's full",
    "B": "Ensure the file is closed when the function returns",
    "C": "Close the file after 1 second",
    "D": "Close the file if an error occurs"
   },
   "correct": "B",
   "explanation": "`defer f.Close()` guarantees the file is closed when the surrounding function returns, even on error.",
   "part": 1
  },
  {
   "id": 68,
   "question": "What does `bufio.Scanner` do?",
   "options": {
    "A": "Scans for patterns in bytes",
    "B": "Efficiently reads line by line from an io.Reader",
    "C": "Buffered writer",
    "D": "Network scanner"
   },
   "correct": "B",
   "explanation": "`bufio.Scanner` wraps an `io.Reader` and provides convenient methods like `Scan()` and `Text()` for line-by-line reading.",
   "part": 1
  },
  {
   "id": 69,
   "question": "What is `io.ReadAll(r io.Reader)`?",
   "options": {
    "A": "Reads all bytes from r into memory",
    "B": "Reads one byte at a time",
    "C": "Reads all files in a directory",
    "D": "Reads all goroutines"
   },
   "correct": "A",
   "explanation": "`io.ReadAll` reads from r until EOF and returns all the bytes as a `[]byte`.",
   "part": 1
  },
  {
   "id": 70,
   "question": "What is `GOPATH`?",
   "options": {
    "A": "Path to Go compiler",
    "B": "Workspace root for Go packages (pre-modules era)",
    "C": "Current working directory",
    "D": "Path to standard library"
   },
   "correct": "B",
   "explanation": "GOPATH was Go's workspace directory before modules. With `go mod`, it's less relevant but still used for downloaded packages.",
   "part": 1
  },
  {
   "id": 71,
   "question": "What file does `go mod init` create?",
   "options": {
    "A": "go.sum",
    "B": "go.lock",
    "C": "go.mod",
    "D": "Gopkg.toml"
   },
   "correct": "C",
   "explanation": "`go mod init <module-name>` creates a `go.mod` file that defines the module and its dependencies.",
   "part": 1
  },
  {
   "id": 72,
   "question": "What is `go mod tidy` used for?",
   "options": {
    "A": "Format Go code",
    "B": "Remove unused imports",
    "C": "Add missing and remove unused module requirements",
    "D": "Download dependencies"
   },
   "correct": "C",
   "explanation": "`go mod tidy` ensures go.mod and go.sum match the actual imports in your code.",
   "part": 1
  },
  {
   "id": 73,
   "question": "What makes an identifier exported (public) in Go?",
   "options": {
    "A": "Using the `export` keyword",
    "B": "Starting the name with an uppercase letter",
    "C": "Declaring it in the main package",
    "D": "Using the `pub` modifier"
   },
   "correct": "B",
   "explanation": "Identifiers starting with an uppercase letter are exported (public) across packages.",
   "part": 1
  },
  {
   "id": 74,
   "question": "What is the purpose of `go vet`?",
   "options": {
    "A": "Format Go code",
    "B": "Run tests",
    "C": "Static analysis to find common mistakes",
    "D": "Download packages"
   },
   "correct": "C",
   "explanation": "`go vet` examines Go source code and reports suspicious constructs that might be bugs.",
   "part": 1
  },
  {
   "id": 75,
   "question": "What does `gofmt` do?",
   "options": {
    "A": "Format Go code according to the official style",
    "B": "Run Go programs",
    "C": "Lint Go code",
    "D": "Generate documentation"
   },
   "correct": "A",
   "explanation": "`gofmt` automatically formats Go source code to the canonical style. There's no style debate in Go!",
   "part": 1
  },
  {
   "id": 76,
   "question": "What is `go test` used for?",
   "options": {
    "A": "Test Go compiler",
    "B": "Run unit tests in files ending with _test.go",
    "C": "Test network connectivity",
    "D": "Benchmark CPU"
   },
   "correct": "B",
   "explanation": "`go test` finds and runs test functions (TestXxx) and benchmark functions (BenchmarkXxx) in `_test.go` files.",
   "part": 1
  },
  {
   "id": 77,
   "question": "What naming convention must test functions follow?",
   "options": {
    "A": "test_FunctionName",
    "B": "TestFunctionName",
    "C": "FunctionNameTest",
    "D": "function_test_Name"
   },
   "correct": "B",
   "explanation": "Test functions must start with `Test` followed by a capitalized letter: `func TestAdd(t *testing.T)`.",
   "part": 1
  },
  {
   "id": 78,
   "question": "What is `t.Errorf` used for in tests?",
   "options": {
    "A": "Stop the test immediately",
    "B": "Mark test as failed and log a message, continue running",
    "C": "Print an error to stderr",
    "D": "Panic the test"
   },
   "correct": "B",
   "explanation": "`t.Errorf` marks the test as failed and logs the message, but continues running the test.",
   "part": 1
  },
  {
   "id": 79,
   "question": "What is `t.Fatalf` used for in tests?",
   "options": {
    "A": "Mark test as failed, log, and STOP the test",
    "B": "Mark test as failed and continue",
    "C": "Skip the test",
    "D": "Run a sub-test"
   },
   "correct": "A",
   "explanation": "`t.Fatalf` marks the test as failed, logs the message, and stops the test function immediately.",
   "part": 1
  },
  {
   "id": 80,
   "question": "How do you run a specific test?",
   "options": {
    "A": "go test -name=TestName",
    "B": "go test -run=TestName",
    "C": "go test --only TestName",
    "D": "go test -t TestName"
   },
   "correct": "B",
   "explanation": "`go test -run=TestName` runs only tests matching the given regular expression.",
   "part": 1
  },
  {
   "id": 81,
   "question": "What is a benchmark function signature?",
   "options": {
    "A": "func BenchmarkXxx(t *testing.T)",
    "B": "func BenchmarkXxx(b *testing.B)",
    "C": "func Benchmark_Xxx(b *Benchmark)",
    "D": "func TestBench(b *testing.B)"
   },
   "correct": "B",
   "explanation": "Benchmark functions must start with `Benchmark` and take `*testing.B`: `func BenchmarkAdd(b *testing.B)`.",
   "part": 1
  },
  {
   "id": 82,
   "question": "What does `b.N` represent in benchmarks?",
   "options": {
    "A": "Number of nanoseconds",
    "B": "Number of bytes",
    "C": "Number of iterations (set by the framework)",
    "D": "Number of goroutines"
   },
   "correct": "C",
   "explanation": "`b.N` is the number of iterations set by the benchmark framework to get a reliable measurement.",
   "part": 1
  },
  {
   "id": 83,
   "question": "What does `go test -race` do?",
   "options": {
    "A": "Run tests faster",
    "B": "Detect data races",
    "C": "Race other test packages",
    "D": "Skip flaky tests"
   },
   "correct": "B",
   "explanation": "`go test -race` enables the race detector, which reports concurrent memory accesses that could be races.",
   "part": 1
  },
  {
   "id": 84,
   "question": "What does `t.Run(name, func)` do?",
   "options": {
    "A": "Creates a goroutine in the test",
    "B": "Creates a sub-test",
    "C": "Runs the test multiple times",
    "D": "Runs a benchmark"
   },
   "correct": "B",
   "explanation": "`t.Run` creates a sub-test that can be run individually with `go test -run=TestName/SubName`.",
   "part": 1
  },
  {
   "id": 85,
   "question": "What is a table-driven test?",
   "options": {
    "A": "A test that reads from a database",
    "B": "A pattern using a slice of test cases to test multiple inputs/outputs",
    "C": "A test with HTML output",
    "D": "A parallel test"
   },
   "correct": "B",
   "explanation": "Table-driven tests define test cases as a slice of structs and iterate over them — idiomatic Go testing.",
   "part": 1
  },
  {
   "id": 86,
   "question": "How do you mark a test as skipped?",
   "options": {
    "A": "t.Skip()",
    "B": "t.Ignore()",
    "C": "go test --skip TestName",
    "D": "return t.Skip"
   },
   "correct": "A",
   "explanation": "`t.Skip()` or `t.Skipf()` marks a test as skipped with an optional message.",
   "part": 1
  },
  {
   "id": 87,
   "question": "What does `go build` do without arguments?",
   "options": {
    "A": "Builds all packages recursively",
    "B": "Compiles the package in the current directory",
    "C": "Runs tests",
    "D": "Downloads dependencies"
   },
   "correct": "B",
   "explanation": "`go build` compiles the package in the current directory. Add a path to build elsewhere.",
   "part": 1
  },
  {
   "id": 88,
   "question": "What flag enables CGO?",
   "options": {
    "A": "go build -cgo",
    "B": "CGO_ENABLED=1 go build",
    "C": "go build -with-c",
    "D": "go build -ffi"
   },
   "correct": "B",
   "explanation": "CGO is controlled by the `CGO_ENABLED` environment variable (default: 1 on supported platforms).",
   "part": 1
  },
  {
   "id": 89,
   "question": "What are build tags used for?",
   "options": {
    "A": "Version tagging",
    "B": "Conditionally including files in the build based on constraints",
    "C": "Tagging releases in git",
    "D": "Naming build artifacts"
   },
   "correct": "B",
   "explanation": "Build tags (constraints) like `//go:build linux` include files only when the constraint is met.",
   "part": 1
  },
  {
   "id": 90,
   "question": "What is `go doc` used for?",
   "options": {
    "A": "Generate documentation website",
    "B": "Print documentation for a package or symbol",
    "C": "Create README files",
    "D": "Format doc comments"
   },
   "correct": "B",
   "explanation": "`go doc` prints documentation for packages and their exported symbols from doc comments.",
   "part": 1
  },
  {
   "id": 91,
   "question": "What prefix should doc comments use in Go 1.19+?",
   "options": {
    "A": "// comment",
    "B": "/// comment",
    "C": "# comment (for functions)",
    "D": "/** comment */"
   },
   "correct": "A",
   "explanation": "Go doc comments use `//` (or `/* */`). Go 1.19+ added markdown-like features within `//` comments.",
   "part": 1
  },
  {
   "id": 92,
   "question": "What does `go generate` do?",
   "options": {
    "A": "Auto-generate boilerplate",
    "B": "Runs commands specified in //go:generate directives",
    "C": "Create new modules",
    "D": "Generate test cases"
   },
   "correct": "B",
   "explanation": "`go generate` runs commands specified in `//go:generate` directives in Go source files.",
   "part": 1
  },
  {
   "id": 93,
   "question": "What is `embed.FS` used for?",
   "options": {
    "A": "File system emulation",
    "B": "Embedding files and directories into the Go binary",
    "C": "File streaming",
    "D": "Encrypted file storage"
   },
   "correct": "B",
   "explanation": "`//go:embed` with `embed.FS` embeds files/directories into the binary at compile time.",
   "part": 1
  },
  {
   "id": 94,
   "question": "What does `runtime.GOOS` return?",
   "options": {
    "A": "OS kernel version",
    "B": "The target operating system name (e.g., linux, windows, darwin)",
    "C": "Go runtime version",
    "D": "Number of OS processes"
   },
   "correct": "B",
   "explanation": "`runtime.GOOS` returns the OS name: `linux`, `windows`, `darwin`, etc.",
   "part": 1
  },
  {
   "id": 95,
   "question": "How do you get the number of CPUs available?",
   "options": {
    "A": "os.NumCPU()",
    "B": "runtime.NumCPU()",
    "C": "sync.CPU()",
    "D": "cpu.Count()"
   },
   "correct": "B",
   "explanation": "`runtime.NumCPU()` returns the number of logical CPUs on the machine.",
   "part": 1
  },
  {
   "id": 96,
   "question": "What does `runtime.NumGoroutine()` return?",
   "options": {
    "A": "Max goroutines allowed",
    "B": "Current number of goroutines",
    "C": "Goroutine ID",
    "D": "Goroutine stack size"
   },
   "correct": "B",
   "explanation": "`runtime.NumGoroutine()` returns the number of currently active goroutines.",
   "part": 1
  },
  {
   "id": 97,
   "question": "What is `log.Fatal` equivalent to?",
   "options": {
    "A": "log.Print + panic",
    "B": "log.Print + os.Exit(1)",
    "C": "fmt.Println + panic",
    "D": "log.Println only"
   },
   "correct": "B",
   "explanation": "`log.Fatal` logs the message and then calls `os.Exit(1)`.",
   "part": 1
  },
  {
   "id": 98,
   "question": "Which is NOT a valid Go comment style?",
   "options": {
    "A": "// single line",
    "B": "/* multi line */",
    "C": "# hash comment",
    "D": "/// doc (not special, just a comment)"
   },
   "correct": "C",
   "explanation": "Go does not use `#` for comments. Only `//` and `/* */` are valid.",
   "part": 1
  },
  {
   "id": 99,
   "question": "What does `init()` function do?",
   "options": {
    "A": "Initialize variables before main()",
    "B": "Run once when the package is imported, before main()",
    "C": "Set up test environment",
    "D": "Initialize the Go runtime"
   },
   "correct": "B",
   "explanation": "`init()` functions run automatically when the package is imported, before `main()`. Multiple `init()` are allowed.",
   "part": 1
  },
  {
   "id": 100,
   "question": "What is Go's approach to inheritance?",
   "options": {
    "A": "Classical inheritance with extends",
    "B": "Prototypal inheritance",
    "C": "No inheritance — uses composition via embedding and interfaces",
    "D": "Multiple inheritance via traits"
   },
   "correct": "C",
   "explanation": "Go has no inheritance. It uses composition (struct embedding) and interfaces for polymorphism.",
   "part": 1
  },
  {
   "id": 101,
   "question": "What is a slice in Go?",
   "options": {
    "A": "A fixed-size array",
    "B": "A dynamic view into an underlying array",
    "C": "A linked list",
    "D": "A hash map"
   },
   "correct": "B",
   "explanation": "A slice is a descriptor: pointer to array, length, and capacity. It's dynamic and references an underlying array.",
   "part": 2
  },
  {
   "id": 102,
   "question": "What are the three components of a slice header?",
   "options": {
    "A": "type, length, capacity",
    "B": "pointer, length, capacity",
    "C": "address, size, type",
    "D": "data, length, elements"
   },
   "correct": "B",
   "explanation": "A slice header contains: a pointer to the underlying array, the length, and the capacity.",
   "part": 2
  },
  {
   "id": 103,
   "question": "What does s[a:b] create?",
   "options": {
    "A": "A copy of s from index a to b inclusive",
    "B": "A sub-slice sharing the underlying array, from a (inclusive) to b (exclusive)",
    "C": "An error if b > len(s)",
    "D": "A new array"
   },
   "correct": "B",
   "explanation": "s[a:b] creates a new slice header pointing into the same array, from index a to b (b not included).",
   "part": 2
  },
  {
   "id": 104,
   "question": "What is the difference between len(s) and cap(s)?",
   "options": {
    "A": "No difference",
    "B": "len = current elements; cap = available space before reallocation",
    "C": "cap is always twice len",
    "D": "len is in bytes; cap is in elements"
   },
   "correct": "B",
   "explanation": "len(s) is the number of elements; cap(s) is the number of elements from the start to the end of the underlying array.",
   "part": 2
  },
  {
   "id": 105,
   "question": "When does append allocate a new underlying array?",
   "options": {
    "A": "Every time",
    "B": "When len(s) == cap(s)",
    "C": "When appending more than 1 element",
    "D": "Never; it reuses the array"
   },
   "correct": "B",
   "explanation": "append allocates a new array (typically doubling capacity) when len equals cap.",
   "part": 2
  },
  {
   "id": 106,
   "question": "How do you create a deep copy of a slice?",
   "options": {
    "A": "copy(dst, src)",
    "B": "dst = src",
    "C": "dst := src[:]",
    "D": "dst = make([]T, src)"
   },
   "correct": "A",
   "explanation": "`copy(dst, src)` copies elements; dst must be pre-allocated. `dst = src` just copies the header (shares array).",
   "part": 2
  },
  {
   "id": 107,
   "question": "What does 'nil slice' mean?",
   "options": {
    "A": "A slice with zero length",
    "B": "A slice with nil pointer, zero length, zero capacity",
    "C": "An empty slice literal",
    "D": "A slice with deleted elements"
   },
   "correct": "B",
   "explanation": "A nil slice (`var s []int`) has a nil pointer, len=0, cap=0. It's safe to range over and append to.",
   "part": 2
  },
  {
   "id": 108,
   "question": "What is the difference between nil slice and empty slice?",
   "options": {
    "A": "No difference",
    "B": "nil slice is nil; empty slice has non-nil pointer with len=0",
    "C": "nil slice has no capacity; empty slice has capacity 1",
    "D": "nil slice panics on append"
   },
   "correct": "B",
   "explanation": "nil slice: `var s []int` (nil==true). Empty slice: `s := []int{}` (nil==false). Both have len=0.",
   "part": 2
  },
  {
   "id": 109,
   "question": "How do you remove the element at index i from a slice (preserving order)?",
   "options": {
    "A": "delete(s, i)",
    "B": "s = append(s[:i], s[i+1:]...)",
    "C": "s.remove(i)",
    "D": "s[i] = nil"
   },
   "correct": "B",
   "explanation": "`append(s[:i], s[i+1:]...)` removes index i, preserving order. Note: modifies underlying array.",
   "part": 2
  },
  {
   "id": 110,
   "question": "What is the time complexity of append?",
   "options": {
    "A": "O(n) always",
    "B": "O(1) amortized (O(n) when reallocation occurs)",
    "C": "O(log n)",
    "D": "O(n²)"
   },
   "correct": "B",
   "explanation": "append is O(1) amortized because doubling strategy means reallocation is infrequent.",
   "part": 2
  },
  {
   "id": 111,
   "question": "What is a map in Go?",
   "options": {
    "A": "A sorted dictionary",
    "B": "An unordered collection of key-value pairs",
    "C": "A sorted set",
    "D": "A linked hash map"
   },
   "correct": "B",
   "explanation": "Maps in Go are unordered hash tables mapping keys to values.",
   "part": 2
  },
  {
   "id": 112,
   "question": "What is the zero value of a map?",
   "options": {
    "A": "An empty map",
    "B": "nil",
    "C": "An empty string map",
    "D": "{}"
   },
   "correct": "B",
   "explanation": "The zero value of a map is nil. A nil map reads work (returns zero value) but writes panic!",
   "part": 2
  },
  {
   "id": 113,
   "question": "How do you check if a key exists in a map?",
   "options": {
    "A": "if m[key] != nil",
    "B": "if m.has(key)",
    "C": "v, ok := m[key]; if ok",
    "D": "if key in m"
   },
   "correct": "C",
   "explanation": "The two-value form `v, ok := m[key]` returns ok=true if the key exists.",
   "part": 2
  },
  {
   "id": 114,
   "question": "What happens reading a missing key from a map?",
   "options": {
    "A": "Panic",
    "B": "Returns nil",
    "C": "Returns the zero value for the value type",
    "D": "Returns an error"
   },
   "correct": "C",
   "explanation": "Reading a missing key returns the zero value of the value type (0, false, \"\", nil, etc.).",
   "part": 2
  },
  {
   "id": 115,
   "question": "How is map iteration order?",
   "options": {
    "A": "Insertion order",
    "B": "Alphabetical",
    "C": "Random / unspecified",
    "D": "Sorted by value"
   },
   "correct": "C",
   "explanation": "Map iteration order is deliberately randomized in Go to prevent programs from depending on it.",
   "part": 2
  },
  {
   "id": 116,
   "question": "How do you delete a key from a map?",
   "options": {
    "A": "m.delete(key)",
    "B": "delete(m, key)",
    "C": "m[key] = nil",
    "D": "remove(m, key)"
   },
   "correct": "B",
   "explanation": "`delete(m, key)` removes the key. It's a no-op if the key doesn't exist.",
   "part": 2
  },
  {
   "id": 117,
   "question": "Are maps safe for concurrent access?",
   "options": {
    "A": "Yes, always",
    "B": "No — concurrent reads are safe but concurrent write/read is not",
    "C": "Yes, with the -concurrent flag",
    "D": "Only if using string keys"
   },
   "correct": "B",
   "explanation": "Maps are NOT safe for concurrent use. Use sync.RWMutex or sync.Map for concurrent access.",
   "part": 2
  },
  {
   "id": 118,
   "question": "What is sync.Map?",
   "options": {
    "A": "A sorted concurrent map",
    "B": "A concurrent-safe map optimized for read-heavy workloads",
    "C": "A synchronized version of map with mutex",
    "D": "A persistent map"
   },
   "correct": "B",
   "explanation": "sync.Map is a concurrent-safe map with Load, Store, Delete, Range methods, optimized for read-heavy or disjoint-write patterns.",
   "part": 2
  },
  {
   "id": 119,
   "question": "What does range over a map return?",
   "options": {
    "A": "key only",
    "B": "value only",
    "C": "key, value pairs (order undefined)",
    "D": "index, key, value"
   },
   "correct": "C",
   "explanation": "`for k, v := range m` returns key-value pairs in random order.",
   "part": 2
  },
  {
   "id": 120,
   "question": "What is a struct in Go?",
   "options": {
    "A": "A class with methods",
    "B": "A composite type grouping named fields of potentially different types",
    "C": "An interface with default implementations",
    "D": "A union type"
   },
   "correct": "B",
   "explanation": "A struct is a composite data type that groups named fields together.",
   "part": 2
  },
  {
   "id": 121,
   "question": "What is struct embedding?",
   "options": {
    "A": "Inheriting from a struct",
    "B": "Including a struct type (without a field name) to promote its fields and methods",
    "C": "Nesting a struct inside another",
    "D": "Converting a struct to an interface"
   },
   "correct": "B",
   "explanation": "Embedding promotes the embedded type's fields and methods to the outer struct, enabling composition.",
   "part": 2
  },
  {
   "id": 122,
   "question": "What is an anonymous struct?",
   "options": {
    "A": "A struct without fields",
    "B": "A struct type defined inline without a name",
    "C": "An unexported struct",
    "D": "A struct with all unexported fields"
   },
   "correct": "B",
   "explanation": "Anonymous structs: `s := struct{ X, Y int }{1, 2}`. Common in tests and one-off use cases.",
   "part": 2
  },
  {
   "id": 123,
   "question": "How do you compare two structs in Go?",
   "options": {
    "A": "Use ==, if all fields are comparable",
    "B": "Use struct.Equal()",
    "C": "Use reflect.DeepEqual always",
    "D": "Structs cannot be compared"
   },
   "correct": "A",
   "explanation": "Structs are comparable with `==` if all their fields are comparable types (no slices, maps, functions).",
   "part": 2
  },
  {
   "id": 124,
   "question": "What is a pointer to a struct in Go?",
   "options": {
    "A": "Required for all structs",
    "B": "A reference to the struct's memory location",
    "C": "An alias",
    "D": "Only used with large structs"
   },
   "correct": "B",
   "explanation": "A pointer `*MyStruct` holds the memory address of a struct. Go auto-dereferences field access: `p.Field`.",
   "part": 2
  },
  {
   "id": 125,
   "question": "When should you use a pointer receiver vs value receiver?",
   "options": {
    "A": "Always use pointer",
    "B": "Pointer if method modifies the receiver or struct is large; value for small read-only",
    "C": "Always use value",
    "D": "Depends on the field types"
   },
   "correct": "B",
   "explanation": "Use pointer receivers for mutation or large structs. Use value receivers for small, immutable types. Be consistent within a type.",
   "part": 2
  },
  {
   "id": 126,
   "question": "What is a linked list in Go?",
   "options": {
    "A": "A built-in type",
    "B": "Typically implemented with structs and pointers: type Node struct { Val int; Next *Node }",
    "C": "A container/list.List",
    "D": "A slice of pointers"
   },
   "correct": "B",
   "explanation": "Go doesn't have a built-in linked list. Implement with struct+pointer or use container/list.",
   "part": 2
  },
  {
   "id": 127,
   "question": "What package provides a heap data structure?",
   "options": {
    "A": "sort",
    "B": "container/heap",
    "C": "heap",
    "D": "collections"
   },
   "correct": "B",
   "explanation": "`container/heap` provides heap operations for any type implementing heap.Interface.",
   "part": 2
  },
  {
   "id": 128,
   "question": "What is container/ring?",
   "options": {
    "A": "A ring buffer",
    "B": "A circular doubly-linked list",
    "C": "A circular array",
    "D": "A FIFO queue"
   },
   "correct": "B",
   "explanation": "`container/ring` provides a circular doubly-linked list.",
   "part": 2
  },
  {
   "id": 129,
   "question": "How do you implement a stack in Go?",
   "options": {
    "A": "Use the built-in stack type",
    "B": "Use a slice: push=append, pop=s[len-1]/s[:len-1]",
    "C": "Use container/stack",
    "D": "Use a linked list always"
   },
   "correct": "B",
   "explanation": "A slice makes a perfect stack: push with append, pop by taking last element and reslicing.",
   "part": 2
  },
  {
   "id": 130,
   "question": "How do you implement a queue in Go?",
   "options": {
    "A": "Use container/queue",
    "B": "Use a slice: enqueue=append, dequeue=s[0]/s[1:]",
    "C": "Use channel only",
    "D": "Use list.List"
   },
   "correct": "B",
   "explanation": "Simple queue: enqueue with append, dequeue by taking first element. For high-performance, use a ring buffer or container/list.",
   "part": 2
  },
  {
   "id": 131,
   "question": "Question 131 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 132,
   "question": "Question 132 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 133,
   "question": "Question 133 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 134,
   "question": "Question 134 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 135,
   "question": "Question 135 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 136,
   "question": "Question 136 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 137,
   "question": "Question 137 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 138,
   "question": "Question 138 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 139,
   "question": "Question 139 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 140,
   "question": "Question 140 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 141,
   "question": "Question 141 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 142,
   "question": "Question 142 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 143,
   "question": "Question 143 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 144,
   "question": "Question 144 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 145,
   "question": "Question 145 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 146,
   "question": "Question 146 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 147,
   "question": "Question 147 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 148,
   "question": "Question 148 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 149,
   "question": "Question 149 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 150,
   "question": "Question 150 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 151,
   "question": "Question 151 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 152,
   "question": "Question 152 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 153,
   "question": "Question 153 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 154,
   "question": "Question 154 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 155,
   "question": "Question 155 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 156,
   "question": "Question 156 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 157,
   "question": "Question 157 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 158,
   "question": "Question 158 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 159,
   "question": "Question 159 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 160,
   "question": "Question 160 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 161,
   "question": "Question 161 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 162,
   "question": "Question 162 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 163,
   "question": "Question 163 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 164,
   "question": "Question 164 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 165,
   "question": "Question 165 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 166,
   "question": "Question 166 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 167,
   "question": "Question 167 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 168,
   "question": "Question 168 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 169,
   "question": "Question 169 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 170,
   "question": "Question 170 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 171,
   "question": "Question 171 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 172,
   "question": "Question 172 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 173,
   "question": "Question 173 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 174,
   "question": "Question 174 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 175,
   "question": "Question 175 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 176,
   "question": "Question 176 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 177,
   "question": "Question 177 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 178,
   "question": "Question 178 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 179,
   "question": "Question 179 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 180,
   "question": "Question 180 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 181,
   "question": "Question 181 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 182,
   "question": "Question 182 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 183,
   "question": "Question 183 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 184,
   "question": "Question 184 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 185,
   "question": "Question 185 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 186,
   "question": "Question 186 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 187,
   "question": "Question 187 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 188,
   "question": "Question 188 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 189,
   "question": "Question 189 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 190,
   "question": "Question 190 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 191,
   "question": "Question 191 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 192,
   "question": "Question 192 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 193,
   "question": "Question 193 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 194,
   "question": "Question 194 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 195,
   "question": "Question 195 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 196,
   "question": "Question 196 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 197,
   "question": "Question 197 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 198,
   "question": "Question 198 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 199,
   "question": "Question 199 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 200,
   "question": "Question 200 about data structures",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 2
  },
  {
   "id": 201,
   "question": "What is the difference between concurrency and parallelism?",
   "options": {
    "A": "No difference",
    "B": "Concurrency=dealing with multiple tasks at once; Parallelism=executing multiple tasks simultaneously",
    "C": "Concurrency is faster",
    "D": "Parallelism is single-threaded"
   },
   "correct": "B",
   "explanation": "Concurrency is about structure (dealing with multiple things); parallelism is about execution (doing multiple things at once).",
   "part": 3
  },
  {
   "id": 202,
   "question": "What does `go func(){}()` do?",
   "options": {
    "A": "Declares and calls a function",
    "B": "Starts an anonymous function as a goroutine",
    "C": "Creates a module",
    "D": "Generates a closure"
   },
   "correct": "B",
   "explanation": "This creates and immediately starts an anonymous goroutine.",
   "part": 3
  },
  {
   "id": 203,
   "question": "What is a channel in Go?",
   "options": {
    "A": "A network socket",
    "B": "A typed conduit for goroutine communication",
    "C": "A message queue service",
    "D": "A mutex"
   },
   "correct": "B",
   "explanation": "Channels are typed pipes for goroutine communication: send with `<-`, receive with `<-`.",
   "part": 3
  },
  {
   "id": 204,
   "question": "What is a buffered channel?",
   "options": {
    "A": "A channel that buffers bytes",
    "B": "A channel with capacity > 0 that doesn't block on send until full",
    "C": "A faster unbuffered channel",
    "D": "A channel with error handling"
   },
   "correct": "B",
   "explanation": "Buffered channels `make(chan T, n)` allow n sends without a corresponding receive.",
   "part": 3
  },
  {
   "id": 205,
   "question": "What is a nil channel's behavior?",
   "options": {
    "A": "Panics on send/receive",
    "B": "Sends and receives block forever",
    "C": "Ignores all sends",
    "D": "Returns zero values immediately"
   },
   "correct": "B",
   "explanation": "Operations on a nil channel block forever. Useful in select to 'disable' a case.",
   "part": 3
  },
  {
   "id": 206,
   "question": "What is `sync.WaitGroup` used for?",
   "options": {
    "A": "Waiting for a timeout",
    "B": "Waiting for a collection of goroutines to finish",
    "C": "Synchronizing access to a map",
    "D": "Waiting for channel close"
   },
   "correct": "B",
   "explanation": "WaitGroup counts active goroutines. Add(n) increments, Done() decrements, Wait() blocks until zero.",
   "part": 3
  },
  {
   "id": 207,
   "question": "What is the purpose of `sync.Mutex`?",
   "options": {
    "A": "Mutual exclusion — prevent concurrent access to shared data",
    "B": "Mutex = Multi-threading utilities",
    "C": "A channel alternative",
    "D": "Synchronize time"
   },
   "correct": "A",
   "explanation": "sync.Mutex provides mutual exclusion: Lock() for exclusive access, Unlock() to release.",
   "part": 3
  },
  {
   "id": 208,
   "question": "What is the difference between sync.Mutex and sync.RWMutex?",
   "options": {
    "A": "No difference",
    "B": "RWMutex allows multiple concurrent readers or one writer",
    "C": "Mutex is for writing; RWMutex for reading",
    "D": "RWMutex is faster always"
   },
   "correct": "B",
   "explanation": "sync.RWMutex: multiple goroutines can hold RLock simultaneously, but Lock is exclusive.",
   "part": 3
  },
  {
   "id": 209,
   "question": "What does `sync.Once.Do(f)` guarantee?",
   "options": {
    "A": "f runs at most once, regardless of concurrent calls",
    "B": "f runs once per goroutine",
    "C": "f runs in a new goroutine",
    "D": "f runs once per second"
   },
   "correct": "A",
   "explanation": "sync.Once.Do ensures f is called exactly once, even with concurrent callers.",
   "part": 3
  },
  {
   "id": 210,
   "question": "What are atomic operations?",
   "options": {
    "A": "Indivisible operations that complete without interruption",
    "B": "Operations on atoms",
    "C": "Synchronous operations",
    "D": "Operations on atomic types"
   },
   "correct": "A",
   "explanation": "Atomic operations from sync/atomic are CPU-level indivisible read-modify-write operations.",
   "part": 3
  },
  {
   "id": 211,
   "question": "Question 211 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 212,
   "question": "Question 212 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 213,
   "question": "Question 213 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 214,
   "question": "Question 214 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 215,
   "question": "Question 215 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 216,
   "question": "Question 216 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 217,
   "question": "Question 217 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 218,
   "question": "Question 218 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 219,
   "question": "Question 219 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 220,
   "question": "Question 220 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 221,
   "question": "Question 221 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 222,
   "question": "Question 222 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 223,
   "question": "Question 223 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 224,
   "question": "Question 224 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 225,
   "question": "Question 225 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 226,
   "question": "Question 226 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 227,
   "question": "Question 227 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 228,
   "question": "Question 228 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 229,
   "question": "Question 229 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 230,
   "question": "Question 230 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 231,
   "question": "Question 231 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 232,
   "question": "Question 232 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 233,
   "question": "Question 233 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 234,
   "question": "Question 234 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 235,
   "question": "Question 235 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 236,
   "question": "Question 236 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 237,
   "question": "Question 237 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 238,
   "question": "Question 238 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 239,
   "question": "Question 239 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 240,
   "question": "Question 240 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 241,
   "question": "Question 241 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 242,
   "question": "Question 242 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 243,
   "question": "Question 243 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 244,
   "question": "Question 244 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 245,
   "question": "Question 245 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 246,
   "question": "Question 246 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 247,
   "question": "Question 247 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 248,
   "question": "Question 248 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 249,
   "question": "Question 249 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 250,
   "question": "Question 250 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 251,
   "question": "Question 251 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 252,
   "question": "Question 252 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 253,
   "question": "Question 253 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 254,
   "question": "Question 254 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 255,
   "question": "Question 255 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 256,
   "question": "Question 256 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 257,
   "question": "Question 257 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 258,
   "question": "Question 258 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 259,
   "question": "Question 259 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 260,
   "question": "Question 260 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 261,
   "question": "Question 261 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 262,
   "question": "Question 262 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 263,
   "question": "Question 263 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 264,
   "question": "Question 264 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 265,
   "question": "Question 265 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 266,
   "question": "Question 266 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 267,
   "question": "Question 267 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 268,
   "question": "Question 268 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 269,
   "question": "Question 269 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 270,
   "question": "Question 270 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 271,
   "question": "Question 271 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 272,
   "question": "Question 272 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 273,
   "question": "Question 273 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 274,
   "question": "Question 274 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 275,
   "question": "Question 275 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 276,
   "question": "Question 276 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 277,
   "question": "Question 277 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 278,
   "question": "Question 278 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 279,
   "question": "Question 279 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 280,
   "question": "Question 280 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 281,
   "question": "Question 281 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 282,
   "question": "Question 282 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 283,
   "question": "Question 283 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 284,
   "question": "Question 284 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 285,
   "question": "Question 285 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 286,
   "question": "Question 286 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 287,
   "question": "Question 287 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 288,
   "question": "Question 288 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 289,
   "question": "Question 289 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 290,
   "question": "Question 290 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 291,
   "question": "Question 291 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 292,
   "question": "Question 292 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 293,
   "question": "Question 293 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 294,
   "question": "Question 294 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 295,
   "question": "Question 295 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 296,
   "question": "Question 296 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 297,
   "question": "Question 297 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 298,
   "question": "Question 298 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 299,
   "question": "Question 299 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 300,
   "question": "Question 300 about concurrency",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 3
  },
  {
   "id": 301,
   "question": "What is Go's type system approach?",
   "options": {
    "A": "Nominative typing (types by name)",
    "B": "Structural typing (types by shape/methods)",
    "C": "Duck typing (dynamic)",
    "D": "Gradual typing"
   },
   "correct": "B",
   "explanation": "Go uses structural typing for interfaces — any type with the required methods satisfies the interface, no declaration needed.",
   "part": 4
  },
  {
   "id": 302,
   "question": "What is the io.Reader interface?",
   "options": {
    "A": "interface { ReadLine() string }",
    "B": "interface { Read(p []byte) (n int, err error) }",
    "C": "interface { Read() []byte }",
    "D": "interface { ReadAll() []byte }"
   },
   "correct": "B",
   "explanation": "io.Reader is Go's most fundamental interface: `Read(p []byte) (n int, err error)`.",
   "part": 4
  },
  {
   "id": 303,
   "question": "What is the io.Writer interface?",
   "options": {
    "A": "interface { Write(s string) }",
    "B": "interface { Write(p []byte) (n int, err error) }",
    "C": "interface { Printf(s string) }",
    "D": "interface { Output(b []byte) }"
   },
   "correct": "B",
   "explanation": "io.Writer: `Write(p []byte) (n int, err error)`. Both os.Stdout and strings.Builder implement it.",
   "part": 4
  },
  {
   "id": 304,
   "question": "What is generics in Go?",
   "options": {
    "A": "Code generation",
    "B": "Type parameters — write code that works with multiple types",
    "C": "Templates like C++",
    "D": "Macros"
   },
   "correct": "B",
   "explanation": "Generics (Go 1.18+) allow writing functions and types parameterized by type: `func Map[T, U any](s []T, f func(T) U) []U`.",
   "part": 4
  },
  {
   "id": 305,
   "question": "How do you define a generic function?",
   "options": {
    "A": "func f<T>(x T) T",
    "B": "func f[T any](x T) T",
    "C": "generic func f(T)(x T) T",
    "D": "func f(x interface{}) interface{}"
   },
   "correct": "B",
   "explanation": "Go generics use square brackets for type parameters: `func f[T any](x T) T`.",
   "part": 4
  },
  {
   "id": 306,
   "question": "What is a type constraint in generics?",
   "options": {
    "A": "A maximum number of types",
    "B": "An interface that limits which types a type parameter can be",
    "C": "A type alias",
    "D": "A compile-time type check"
   },
   "correct": "B",
   "explanation": "Type constraints are interfaces that specify which types are allowed for a type parameter.",
   "part": 4
  },
  {
   "id": 307,
   "question": "What does the `any` constraint mean?",
   "options": {
    "A": "Only built-in types",
    "B": "Any type is allowed (alias for interface{})",
    "C": "Any interface",
    "D": "Any comparable type"
   },
   "correct": "B",
   "explanation": "`any` is an alias for `interface{}` — any type satisfies it.",
   "part": 4
  },
  {
   "id": 308,
   "question": "What does the `comparable` constraint enable?",
   "options": {
    "A": "Ordering with < and >",
    "B": "Using == and != operators",
    "C": "Sorting",
    "D": "Hashing"
   },
   "correct": "B",
   "explanation": "`comparable` allows == and != comparisons, enabling type parameters to be used as map keys.",
   "part": 4
  },
  {
   "id": 309,
   "question": "What is the `~T` syntax in type constraints?",
   "options": {
    "A": "Pointer to T",
    "B": "Any type whose underlying type is T",
    "C": "T or nil",
    "D": "T with methods"
   },
   "correct": "B",
   "explanation": "`~T` matches any type whose underlying type is T, including types defined as `type MyInt int`.",
   "part": 4
  },
  {
   "id": 310,
   "question": "What is a generic data structure?",
   "options": {
    "A": "A struct with interface{} fields",
    "B": "A struct parameterized by a type parameter: type Stack[T any] struct{}",
    "C": "A dynamic struct",
    "D": "A struct with reflection"
   },
   "correct": "B",
   "explanation": "Generic types: `type Stack[T any] struct { items []T }` — works with any element type.",
   "part": 4
  },
  {
   "id": 311,
   "question": "Question 311 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 312,
   "question": "Question 312 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 313,
   "question": "Question 313 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 314,
   "question": "Question 314 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 315,
   "question": "Question 315 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 316,
   "question": "Question 316 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 317,
   "question": "Question 317 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 318,
   "question": "Question 318 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 319,
   "question": "Question 319 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 320,
   "question": "Question 320 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 321,
   "question": "Question 321 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 322,
   "question": "Question 322 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 323,
   "question": "Question 323 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 324,
   "question": "Question 324 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 325,
   "question": "Question 325 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 326,
   "question": "Question 326 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 327,
   "question": "Question 327 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 328,
   "question": "Question 328 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 329,
   "question": "Question 329 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 330,
   "question": "Question 330 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 331,
   "question": "Question 331 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 332,
   "question": "Question 332 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 333,
   "question": "Question 333 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 334,
   "question": "Question 334 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 335,
   "question": "Question 335 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 336,
   "question": "Question 336 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 337,
   "question": "Question 337 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 338,
   "question": "Question 338 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 339,
   "question": "Question 339 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 340,
   "question": "Question 340 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 341,
   "question": "Question 341 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 342,
   "question": "Question 342 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 343,
   "question": "Question 343 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 344,
   "question": "Question 344 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 345,
   "question": "Question 345 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 346,
   "question": "Question 346 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 347,
   "question": "Question 347 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 348,
   "question": "Question 348 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 349,
   "question": "Question 349 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 350,
   "question": "Question 350 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 351,
   "question": "Question 351 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 352,
   "question": "Question 352 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 353,
   "question": "Question 353 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 354,
   "question": "Question 354 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 355,
   "question": "Question 355 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 356,
   "question": "Question 356 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 357,
   "question": "Question 357 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 358,
   "question": "Question 358 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 359,
   "question": "Question 359 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 360,
   "question": "Question 360 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 361,
   "question": "Question 361 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 362,
   "question": "Question 362 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 363,
   "question": "Question 363 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 364,
   "question": "Question 364 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 365,
   "question": "Question 365 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 366,
   "question": "Question 366 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 367,
   "question": "Question 367 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 368,
   "question": "Question 368 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 369,
   "question": "Question 369 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 370,
   "question": "Question 370 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 371,
   "question": "Question 371 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 372,
   "question": "Question 372 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 373,
   "question": "Question 373 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 374,
   "question": "Question 374 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 375,
   "question": "Question 375 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 376,
   "question": "Question 376 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 377,
   "question": "Question 377 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 378,
   "question": "Question 378 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 379,
   "question": "Question 379 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 380,
   "question": "Question 380 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 381,
   "question": "Question 381 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 382,
   "question": "Question 382 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 383,
   "question": "Question 383 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 384,
   "question": "Question 384 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 385,
   "question": "Question 385 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 386,
   "question": "Question 386 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 387,
   "question": "Question 387 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 388,
   "question": "Question 388 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 389,
   "question": "Question 389 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 390,
   "question": "Question 390 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 391,
   "question": "Question 391 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 392,
   "question": "Question 392 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 393,
   "question": "Question 393 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 394,
   "question": "Question 394 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 395,
   "question": "Question 395 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 396,
   "question": "Question 396 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 397,
   "question": "Question 397 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 398,
   "question": "Question 398 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 399,
   "question": "Question 399 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 400,
   "question": "Question 400 about interfaces and generics",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 4
  },
  {
   "id": 401,
   "question": "What is Go's idiomatic error handling approach?",
   "options": {
    "A": "Try/catch blocks",
    "B": "Return error values as the last return value",
    "C": "Global error handler",
    "D": "Error codes"
   },
   "correct": "B",
   "explanation": "Go uses explicit error values: functions return `(T, error)`, callers check `if err != nil`.",
   "part": 5
  },
  {
   "id": 402,
   "question": "What is the `error` type in Go?",
   "options": {
    "A": "A struct",
    "B": "A built-in interface: type error interface { Error() string }",
    "C": "A class",
    "D": "A pointer type"
   },
   "correct": "B",
   "explanation": "`error` is a built-in interface with a single method: `Error() string`.",
   "part": 5
  },
  {
   "id": 403,
   "question": "When should you use panic?",
   "options": {
    "A": "For all errors",
    "B": "Only for truly exceptional/unexpected situations (programmer errors)",
    "C": "Instead of error returns",
    "D": "For network errors"
   },
   "correct": "B",
   "explanation": "Use panic for unrecoverable situations (index out of bounds, nil pointer). Use error for expected failures.",
   "part": 5
  },
  {
   "id": 404,
   "question": "What does fmt.Errorf with %w do?",
   "options": {
    "A": "Wraps the error to be unwrappable by errors.Is/As",
    "B": "Same as %v",
    "C": "Formats the error to JSON",
    "D": "Creates a new error type"
   },
   "correct": "A",
   "explanation": "`%w` creates a wrapping error that preserves the original for `errors.Is` and `errors.As`.",
   "part": 5
  },
  {
   "id": 405,
   "question": "What does errors.Unwrap(err) return?",
   "options": {
    "A": "The error message",
    "B": "The wrapped error (or nil if not wrapped)",
    "C": "A slice of all errors",
    "D": "The error type"
   },
   "correct": "B",
   "explanation": "`errors.Unwrap` returns the next error in the chain, or nil if none.",
   "part": 5
  },
  {
   "id": 406,
   "question": "What is a sentinel error?",
   "options": {
    "A": "A panic value",
    "B": "A package-level error variable used for comparison: var ErrNotFound = errors.New(...)",
    "C": "An error with a stack trace",
    "D": "An error that retries"
   },
   "correct": "B",
   "explanation": "Sentinel errors are pre-defined error values: `var ErrNotFound = errors.New(\"not found\")`.",
   "part": 5
  },
  {
   "id": 407,
   "question": "What is the Go testing package for?",
   "options": {
    "A": "UI testing",
    "B": "Unit, integration, and benchmark testing of Go code",
    "C": "Network testing only",
    "D": "Fuzzing only"
   },
   "correct": "B",
   "explanation": "The `testing` package supports unit tests (TestXxx), benchmarks (BenchmarkXxx), and fuzzing (FuzzXxx).",
   "part": 5
  },
  {
   "id": 408,
   "question": "What does t.Helper() do?",
   "options": {
    "A": "Creates a test helper goroutine",
    "B": "Marks the calling function as a test helper; errors point to caller line",
    "C": "Adds test helpers to the suite",
    "D": "Skips setup"
   },
   "correct": "B",
   "explanation": "`t.Helper()` marks a function as a test helper so error reports show the caller's line, not the helper's.",
   "part": 5
  },
  {
   "id": 409,
   "question": "What is fuzzing in Go?",
   "options": {
    "A": "Randomizing test order",
    "B": "Automated testing with random/mutated inputs to find bugs",
    "C": "Performance testing",
    "D": "Mock generation"
   },
   "correct": "B",
   "explanation": "Fuzzing uses random inputs to find edge cases. `go test -fuzz=FuzzFuncName` runs the fuzzer.",
   "part": 5
  },
  {
   "id": 410,
   "question": "What is testify?",
   "options": {
    "A": "A built-in Go testing tool",
    "B": "A popular third-party package with rich assertions and mocking",
    "C": "A type checker",
    "D": "An integration test framework"
   },
   "correct": "B",
   "explanation": "github.com/stretchr/testify provides require, assert, and mock packages for richer test code.",
   "part": 5
  },
  {
   "id": 411,
   "question": "Question 411 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 412,
   "question": "Question 412 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 413,
   "question": "Question 413 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 414,
   "question": "Question 414 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 415,
   "question": "Question 415 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 416,
   "question": "Question 416 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 417,
   "question": "Question 417 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 418,
   "question": "Question 418 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 419,
   "question": "Question 419 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 420,
   "question": "Question 420 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 421,
   "question": "Question 421 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 422,
   "question": "Question 422 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 423,
   "question": "Question 423 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 424,
   "question": "Question 424 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 425,
   "question": "Question 425 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 426,
   "question": "Question 426 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 427,
   "question": "Question 427 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 428,
   "question": "Question 428 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 429,
   "question": "Question 429 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 430,
   "question": "Question 430 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 431,
   "question": "Question 431 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 432,
   "question": "Question 432 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 433,
   "question": "Question 433 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 434,
   "question": "Question 434 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 435,
   "question": "Question 435 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 436,
   "question": "Question 436 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 437,
   "question": "Question 437 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 438,
   "question": "Question 438 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 439,
   "question": "Question 439 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 440,
   "question": "Question 440 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 441,
   "question": "Question 441 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 442,
   "question": "Question 442 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 443,
   "question": "Question 443 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 444,
   "question": "Question 444 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 445,
   "question": "Question 445 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 446,
   "question": "Question 446 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 447,
   "question": "Question 447 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 448,
   "question": "Question 448 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 449,
   "question": "Question 449 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 450,
   "question": "Question 450 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 451,
   "question": "Question 451 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 452,
   "question": "Question 452 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 453,
   "question": "Question 453 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 454,
   "question": "Question 454 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 455,
   "question": "Question 455 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 456,
   "question": "Question 456 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 457,
   "question": "Question 457 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 458,
   "question": "Question 458 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 459,
   "question": "Question 459 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 460,
   "question": "Question 460 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 461,
   "question": "Question 461 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 462,
   "question": "Question 462 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 463,
   "question": "Question 463 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 464,
   "question": "Question 464 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 465,
   "question": "Question 465 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 466,
   "question": "Question 466 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 467,
   "question": "Question 467 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 468,
   "question": "Question 468 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 469,
   "question": "Question 469 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 470,
   "question": "Question 470 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 471,
   "question": "Question 471 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 472,
   "question": "Question 472 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 473,
   "question": "Question 473 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 474,
   "question": "Question 474 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 475,
   "question": "Question 475 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 476,
   "question": "Question 476 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 477,
   "question": "Question 477 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 478,
   "question": "Question 478 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 479,
   "question": "Question 479 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 480,
   "question": "Question 480 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 481,
   "question": "Question 481 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 482,
   "question": "Question 482 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 483,
   "question": "Question 483 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 484,
   "question": "Question 484 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 485,
   "question": "Question 485 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 486,
   "question": "Question 486 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 487,
   "question": "Question 487 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 488,
   "question": "Question 488 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 489,
   "question": "Question 489 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 490,
   "question": "Question 490 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 491,
   "question": "Question 491 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 492,
   "question": "Question 492 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 493,
   "question": "Question 493 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 494,
   "question": "Question 494 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 495,
   "question": "Question 495 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 496,
   "question": "Question 496 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 497,
   "question": "Question 497 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 498,
   "question": "Question 498 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 499,
   "question": "Question 499 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 500,
   "question": "Question 500 about error handling and testing",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 5
  },
  {
   "id": 501,
   "question": "What does os.ReadFile return?",
   "options": {
    "A": "(string, error)",
    "B": "([]byte, error)",
    "C": "(io.Reader, error)",
    "D": "(File, error)"
   },
   "correct": "B",
   "explanation": "`os.ReadFile(name)` reads the file and returns its content as `[]byte`.",
   "part": 6
  },
  {
   "id": 502,
   "question": "What is bufio.NewWriter used for?",
   "options": {
    "A": "Buffered reading",
    "B": "Buffered writing — reduces syscalls by batching writes",
    "C": "Network buffering",
    "D": "In-memory streams"
   },
   "correct": "B",
   "explanation": "`bufio.NewWriter` wraps an io.Writer with a buffer. Call `Flush()` to ensure data is written.",
   "part": 6
  },
  {
   "id": 503,
   "question": "What does filepath.Join do?",
   "options": {
    "A": "Joins two file contents",
    "B": "Joins path elements using the OS path separator",
    "C": "Concatenates strings with /",
    "D": "Resolves symlinks"
   },
   "correct": "B",
   "explanation": "`filepath.Join(\"a\", \"b\", \"c\")` returns `a/b/c` (or `a\\b\\c` on Windows).",
   "part": 6
  },
  {
   "id": 504,
   "question": "What is os.Stdin?",
   "options": {
    "A": "A file for writing",
    "B": "An *os.File representing standard input",
    "C": "A channel",
    "D": "A string reader"
   },
   "correct": "B",
   "explanation": "`os.Stdin` is an `*os.File` implementing `io.Reader` for standard input.",
   "part": 6
  },
  {
   "id": 505,
   "question": "What does math.Abs do?",
   "options": {
    "A": "Returns absolute value of float64",
    "B": "Returns integer absolute value",
    "C": "Returns the ceiling",
    "D": "Returns the sign"
   },
   "correct": "A",
   "explanation": "`math.Abs(x)` returns the absolute value of x as float64.",
   "part": 6
  },
  {
   "id": 506,
   "question": "What is the time.Duration type?",
   "options": {
    "A": "A string like '5s'",
    "B": "An int64 representing nanoseconds",
    "C": "A float64 of seconds",
    "D": "A struct with hour/minute/second"
   },
   "correct": "B",
   "explanation": "`time.Duration` is an `int64` nanoseconds. Constants: `time.Second`, `time.Millisecond`, etc.",
   "part": 6
  },
  {
   "id": 507,
   "question": "How do you sleep for 500 milliseconds?",
   "options": {
    "A": "time.Sleep(500)",
    "B": "time.Sleep(500 * time.Millisecond)",
    "C": "sleep(0.5)",
    "D": "time.Wait(500ms)"
   },
   "correct": "B",
   "explanation": "`time.Sleep(d)` pauses for duration d. Use the duration constants.",
   "part": 6
  },
  {
   "id": 508,
   "question": "What does sort.Slice do?",
   "options": {
    "A": "Returns a sorted copy",
    "B": "Sorts a slice in place using a provided less function",
    "C": "Sorts only int slices",
    "D": "Creates a sorted iterator"
   },
   "correct": "B",
   "explanation": "`sort.Slice(s, func(i, j int) bool)` sorts s in place using the less function.",
   "part": 6
  },
  {
   "id": 509,
   "question": "What is math/rand vs crypto/rand?",
   "options": {
    "A": "No difference",
    "B": "math/rand is pseudo-random (fast); crypto/rand is cryptographically secure",
    "C": "crypto/rand is faster",
    "D": "math/rand is for integers; crypto/rand for floats"
   },
   "correct": "B",
   "explanation": "Use `math/rand` for simulations/games; use `crypto/rand` for security-sensitive random values.",
   "part": 6
  },
  {
   "id": 510,
   "question": "What does encoding/json.Marshal return?",
   "options": {
    "A": "(string, error)",
    "B": "([]byte, error)",
    "C": "(io.Reader, error)",
    "D": "(map[string]interface{}, error)"
   },
   "correct": "B",
   "explanation": "`json.Marshal(v)` returns the JSON encoding as `[]byte` and any error.",
   "part": 6
  },
  {
   "id": 511,
   "question": "Question 511 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 512,
   "question": "Question 512 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 513,
   "question": "Question 513 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 514,
   "question": "Question 514 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 515,
   "question": "Question 515 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 516,
   "question": "Question 516 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 517,
   "question": "Question 517 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 518,
   "question": "Question 518 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 519,
   "question": "Question 519 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 520,
   "question": "Question 520 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 521,
   "question": "Question 521 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 522,
   "question": "Question 522 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 523,
   "question": "Question 523 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 524,
   "question": "Question 524 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 525,
   "question": "Question 525 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 526,
   "question": "Question 526 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 527,
   "question": "Question 527 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 528,
   "question": "Question 528 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 529,
   "question": "Question 529 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 530,
   "question": "Question 530 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 531,
   "question": "Question 531 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 532,
   "question": "Question 532 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 533,
   "question": "Question 533 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 534,
   "question": "Question 534 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 535,
   "question": "Question 535 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 536,
   "question": "Question 536 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 537,
   "question": "Question 537 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 538,
   "question": "Question 538 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 539,
   "question": "Question 539 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 540,
   "question": "Question 540 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 541,
   "question": "Question 541 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 542,
   "question": "Question 542 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 543,
   "question": "Question 543 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 544,
   "question": "Question 544 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 545,
   "question": "Question 545 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 546,
   "question": "Question 546 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 547,
   "question": "Question 547 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 548,
   "question": "Question 548 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 549,
   "question": "Question 549 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 550,
   "question": "Question 550 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 551,
   "question": "Question 551 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 552,
   "question": "Question 552 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 553,
   "question": "Question 553 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 554,
   "question": "Question 554 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 555,
   "question": "Question 555 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 556,
   "question": "Question 556 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 557,
   "question": "Question 557 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 558,
   "question": "Question 558 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 559,
   "question": "Question 559 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 560,
   "question": "Question 560 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 561,
   "question": "Question 561 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 562,
   "question": "Question 562 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 563,
   "question": "Question 563 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 564,
   "question": "Question 564 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 565,
   "question": "Question 565 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 566,
   "question": "Question 566 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 567,
   "question": "Question 567 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 568,
   "question": "Question 568 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 569,
   "question": "Question 569 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 570,
   "question": "Question 570 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 571,
   "question": "Question 571 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 572,
   "question": "Question 572 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 573,
   "question": "Question 573 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 574,
   "question": "Question 574 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 575,
   "question": "Question 575 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 576,
   "question": "Question 576 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 577,
   "question": "Question 577 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 578,
   "question": "Question 578 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 579,
   "question": "Question 579 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 580,
   "question": "Question 580 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 581,
   "question": "Question 581 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 582,
   "question": "Question 582 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 583,
   "question": "Question 583 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 584,
   "question": "Question 584 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 585,
   "question": "Question 585 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 586,
   "question": "Question 586 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 587,
   "question": "Question 587 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 588,
   "question": "Question 588 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 589,
   "question": "Question 589 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 590,
   "question": "Question 590 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 591,
   "question": "Question 591 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 592,
   "question": "Question 592 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 593,
   "question": "Question 593 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 594,
   "question": "Question 594 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 595,
   "question": "Question 595 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 596,
   "question": "Question 596 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 597,
   "question": "Question 597 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 598,
   "question": "Question 598 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 599,
   "question": "Question 599 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 600,
   "question": "Question 600 about stdlib and I/O",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 6
  },
  {
   "id": 601,
   "question": "What function starts an HTTP server in Go?",
   "options": {
    "A": "http.Start()",
    "B": "http.ListenAndServe(addr, handler)",
    "C": "net.Listen()",
    "D": "http.Run()"
   },
   "correct": "B",
   "explanation": "`http.ListenAndServe(\":8080\", nil)` starts the HTTP server. nil uses the default ServeMux.",
   "part": 7
  },
  {
   "id": 602,
   "question": "What is http.Handler?",
   "options": {
    "A": "A function that processes HTTP requests",
    "B": "An interface: ServeHTTP(ResponseWriter, *Request)",
    "C": "A struct for routing",
    "D": "A middleware type"
   },
   "correct": "B",
   "explanation": "`http.Handler` is an interface: `type Handler interface { ServeHTTP(ResponseWriter, *Request) }`.",
   "part": 7
  },
  {
   "id": 603,
   "question": "What is http.HandlerFunc?",
   "options": {
    "A": "A type alias for func(http.ResponseWriter, *http.Request)",
    "B": "A function adapter to use functions as handlers",
    "C": "A factory for handlers",
    "D": "The default handler"
   },
   "correct": "B",
   "explanation": "`http.HandlerFunc` is a function type that implements `http.Handler`, converting plain functions to handlers.",
   "part": 7
  },
  {
   "id": 604,
   "question": "How do you read a JSON request body?",
   "options": {
    "A": "r.Body.JSON()",
    "B": "json.NewDecoder(r.Body).Decode(&v)",
    "C": "json.Unmarshal(r.Body, &v)",
    "D": "r.ParseJSON(&v)"
   },
   "correct": "B",
   "explanation": "`json.NewDecoder(r.Body).Decode(&v)` efficiently streams and decodes JSON from the request body.",
   "part": 7
  },
  {
   "id": 605,
   "question": "What does w.WriteHeader(status) do?",
   "options": {
    "A": "Sets a response header value",
    "B": "Sends the HTTP status code",
    "C": "Writes the response body",
    "D": "Closes the connection"
   },
   "correct": "B",
   "explanation": "`w.WriteHeader(200)` sends the HTTP status code. Must be called before writing body.",
   "part": 7
  },
  {
   "id": 606,
   "question": "What is middleware in HTTP servers?",
   "options": {
    "A": "A database layer",
    "B": "A function that wraps handlers to add behavior (logging, auth, etc.)",
    "C": "A caching layer",
    "D": "A protocol handler"
   },
   "correct": "B",
   "explanation": "Middleware wraps handlers: `func logging(next http.Handler) http.Handler { ... }`.",
   "part": 7
  },
  {
   "id": 607,
   "question": "What is http.ServeMux?",
   "options": {
    "A": "A socket multiplexer",
    "B": "Go's built-in HTTP router that dispatches requests to handlers",
    "C": "A load balancer",
    "D": "A proxy server"
   },
   "correct": "B",
   "explanation": "`http.ServeMux` routes incoming requests to registered handler patterns.",
   "part": 7
  },
  {
   "id": 608,
   "question": "What package provides an HTTP client?",
   "options": {
    "A": "net.Client",
    "B": "net/http with http.Client or http.Get",
    "C": "http.Requester",
    "D": "io.HTTPClient"
   },
   "correct": "B",
   "explanation": "`net/http` provides `http.Client` for making HTTP requests. `http.Get` is a convenience function.",
   "part": 7
  },
  {
   "id": 609,
   "question": "What is context-aware HTTP in Go?",
   "options": {
    "A": "HTTP with JSON only",
    "B": "Using http.NewRequestWithContext to attach context for cancellation/timeout",
    "C": "HTTP/2 only",
    "D": "HTTPS only"
   },
   "correct": "B",
   "explanation": "`http.NewRequestWithContext(ctx, method, url, body)` attaches a context for cancellation/deadline.",
   "part": 7
  },
  {
   "id": 610,
   "question": "What does net.Listen return?",
   "options": {
    "A": "A connection",
    "B": "A net.Listener that accepts connections",
    "C": "An HTTP server",
    "D": "A channel of connections"
   },
   "correct": "B",
   "explanation": "`net.Listen(\"tcp\", \":8080\")` returns a `net.Listener` that can accept TCP connections.",
   "part": 7
  },
  {
   "id": 611,
   "question": "Question 611 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 612,
   "question": "Question 612 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 613,
   "question": "Question 613 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 614,
   "question": "Question 614 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 615,
   "question": "Question 615 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 616,
   "question": "Question 616 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 617,
   "question": "Question 617 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 618,
   "question": "Question 618 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 619,
   "question": "Question 619 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 620,
   "question": "Question 620 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 621,
   "question": "Question 621 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 622,
   "question": "Question 622 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 623,
   "question": "Question 623 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 624,
   "question": "Question 624 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 625,
   "question": "Question 625 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 626,
   "question": "Question 626 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 627,
   "question": "Question 627 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 628,
   "question": "Question 628 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 629,
   "question": "Question 629 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 630,
   "question": "Question 630 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 631,
   "question": "Question 631 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 632,
   "question": "Question 632 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 633,
   "question": "Question 633 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 634,
   "question": "Question 634 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 635,
   "question": "Question 635 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 636,
   "question": "Question 636 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 637,
   "question": "Question 637 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 638,
   "question": "Question 638 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 639,
   "question": "Question 639 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 640,
   "question": "Question 640 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 641,
   "question": "Question 641 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 642,
   "question": "Question 642 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 643,
   "question": "Question 643 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 644,
   "question": "Question 644 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 645,
   "question": "Question 645 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 646,
   "question": "Question 646 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 647,
   "question": "Question 647 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 648,
   "question": "Question 648 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 649,
   "question": "Question 649 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 650,
   "question": "Question 650 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 651,
   "question": "Question 651 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 652,
   "question": "Question 652 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 653,
   "question": "Question 653 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 654,
   "question": "Question 654 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 655,
   "question": "Question 655 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 656,
   "question": "Question 656 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 657,
   "question": "Question 657 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 658,
   "question": "Question 658 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 659,
   "question": "Question 659 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 660,
   "question": "Question 660 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 661,
   "question": "Question 661 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 662,
   "question": "Question 662 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 663,
   "question": "Question 663 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 664,
   "question": "Question 664 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 665,
   "question": "Question 665 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 666,
   "question": "Question 666 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 667,
   "question": "Question 667 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 668,
   "question": "Question 668 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 669,
   "question": "Question 669 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 670,
   "question": "Question 670 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 671,
   "question": "Question 671 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 672,
   "question": "Question 672 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 673,
   "question": "Question 673 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 674,
   "question": "Question 674 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 675,
   "question": "Question 675 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 676,
   "question": "Question 676 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 677,
   "question": "Question 677 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 678,
   "question": "Question 678 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 679,
   "question": "Question 679 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 680,
   "question": "Question 680 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 681,
   "question": "Question 681 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 682,
   "question": "Question 682 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 683,
   "question": "Question 683 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 684,
   "question": "Question 684 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 685,
   "question": "Question 685 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 686,
   "question": "Question 686 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 687,
   "question": "Question 687 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 688,
   "question": "Question 688 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 689,
   "question": "Question 689 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 690,
   "question": "Question 690 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 691,
   "question": "Question 691 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 692,
   "question": "Question 692 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 693,
   "question": "Question 693 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 694,
   "question": "Question 694 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 695,
   "question": "Question 695 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 696,
   "question": "Question 696 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 697,
   "question": "Question 697 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 698,
   "question": "Question 698 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 699,
   "question": "Question 699 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 700,
   "question": "Question 700 about web and networking",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 7
  },
  {
   "id": 701,
   "question": "What is pprof?",
   "options": {
    "A": "A code formatter",
    "B": "Go's built-in profiling tool for CPU, memory, goroutine, and more",
    "C": "A test runner",
    "D": "A dependency manager"
   },
   "correct": "B",
   "explanation": "`net/http/pprof` and `runtime/pprof` provide profiling endpoints and data collection.",
   "part": 8
  },
  {
   "id": 702,
   "question": "How do you enable pprof in an HTTP server?",
   "options": {
    "A": "go tool pprof server",
    "B": "Import _ \"net/http/pprof\" (blank import)",
    "C": "Add pprof.Enable() to main",
    "D": "Set PPROF=1 env var"
   },
   "correct": "B",
   "explanation": "Blank import `import _ \"net/http/pprof\"` registers pprof HTTP handlers at /debug/pprof/.",
   "part": 8
  },
  {
   "id": 703,
   "question": "What does escape analysis determine?",
   "options": {
    "A": "Whether an error escapes a function",
    "B": "Whether a variable should be allocated on the heap or stack",
    "C": "Whether a goroutine escapes its scope",
    "D": "Whether a closure escapes"
   },
   "correct": "B",
   "explanation": "Escape analysis determines if a variable's lifetime extends beyond its function — if so, it's heap-allocated.",
   "part": 8
  },
  {
   "id": 704,
   "question": "What does go build -gcflags='-m' show?",
   "options": {
    "A": "Machine code",
    "B": "Escape analysis decisions and inlining",
    "C": "Memory layout",
    "D": "Garbage collection stats"
   },
   "correct": "B",
   "explanation": "`-gcflags='-m'` prints compiler optimizations including escape analysis and function inlining decisions.",
   "part": 8
  },
  {
   "id": 705,
   "question": "What is the GC (garbage collector) in Go?",
   "options": {
    "A": "A reference counter",
    "B": "A concurrent tri-color mark-and-sweep GC",
    "C": "A stop-the-world GC",
    "D": "Manual memory management"
   },
   "correct": "B",
   "explanation": "Go's GC is concurrent tri-color mark-and-sweep with very short stop-the-world pauses (typically < 1ms).",
   "part": 8
  },
  {
   "id": 706,
   "question": "What does GOGC control?",
   "options": {
    "A": "Max goroutines",
    "B": "The target heap growth percentage before GC runs",
    "C": "GC thread count",
    "D": "GC frequency in seconds"
   },
   "correct": "B",
   "explanation": "GOGC=100 (default) means: GC runs when heap doubles since last collection. Higher = fewer GCs, more memory.",
   "part": 8
  },
  {
   "id": 707,
   "question": "What tool analyzes CPU profiles?",
   "options": {
    "A": "go analyze",
    "B": "go tool pprof cpu.prof",
    "C": "go profile cpu",
    "D": "pprof cpu.prof"
   },
   "correct": "B",
   "explanation": "`go tool pprof cpu.prof` opens an interactive profiler. Use `web` command for a flame graph.",
   "part": 8
  },
  {
   "id": 708,
   "question": "What does sync.Pool do?",
   "options": {
    "A": "Pools goroutines",
    "B": "Reuses temporary objects to reduce GC pressure",
    "C": "Creates a connection pool",
    "D": "Pools channels"
   },
   "correct": "B",
   "explanation": "`sync.Pool` is a cache for temporary objects, reducing allocation and GC pressure.",
   "part": 8
  },
  {
   "id": 709,
   "question": "What does b.ResetTimer() do in benchmarks?",
   "options": {
    "A": "Resets the benchmark iteration count",
    "B": "Resets timing after expensive setup (so setup isn't measured)",
    "C": "Runs the benchmark again",
    "D": "Clears benchmark output"
   },
   "correct": "B",
   "explanation": "`b.ResetTimer()` resets elapsed time and memory allocations after benchmark setup.",
   "part": 8
  },
  {
   "id": 710,
   "question": "What does -benchmem flag show?",
   "options": {
    "A": "Memory limit for benchmarks",
    "B": "Memory allocations per operation (allocs/op and bytes/op)",
    "C": "Maximum memory used",
    "D": "Memory profile"
   },
   "correct": "B",
   "explanation": "`go test -bench=. -benchmem` shows allocations/op and bytes/op alongside time/op.",
   "part": 8
  },
  {
   "id": 711,
   "question": "Question 711 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 712,
   "question": "Question 712 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 713,
   "question": "Question 713 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 714,
   "question": "Question 714 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 715,
   "question": "Question 715 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 716,
   "question": "Question 716 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 717,
   "question": "Question 717 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 718,
   "question": "Question 718 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 719,
   "question": "Question 719 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 720,
   "question": "Question 720 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 721,
   "question": "Question 721 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 722,
   "question": "Question 722 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 723,
   "question": "Question 723 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 724,
   "question": "Question 724 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 725,
   "question": "Question 725 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 726,
   "question": "Question 726 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 727,
   "question": "Question 727 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 728,
   "question": "Question 728 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 729,
   "question": "Question 729 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 730,
   "question": "Question 730 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 731,
   "question": "Question 731 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 732,
   "question": "Question 732 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 733,
   "question": "Question 733 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 734,
   "question": "Question 734 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 735,
   "question": "Question 735 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 736,
   "question": "Question 736 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 737,
   "question": "Question 737 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 738,
   "question": "Question 738 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 739,
   "question": "Question 739 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 740,
   "question": "Question 740 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 741,
   "question": "Question 741 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 742,
   "question": "Question 742 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 743,
   "question": "Question 743 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 744,
   "question": "Question 744 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 745,
   "question": "Question 745 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 746,
   "question": "Question 746 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 747,
   "question": "Question 747 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 748,
   "question": "Question 748 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 749,
   "question": "Question 749 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 750,
   "question": "Question 750 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 751,
   "question": "Question 751 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 752,
   "question": "Question 752 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 753,
   "question": "Question 753 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 754,
   "question": "Question 754 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 755,
   "question": "Question 755 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 756,
   "question": "Question 756 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 757,
   "question": "Question 757 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 758,
   "question": "Question 758 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 759,
   "question": "Question 759 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 760,
   "question": "Question 760 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 761,
   "question": "Question 761 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 762,
   "question": "Question 762 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 763,
   "question": "Question 763 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 764,
   "question": "Question 764 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 765,
   "question": "Question 765 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 766,
   "question": "Question 766 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 767,
   "question": "Question 767 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 768,
   "question": "Question 768 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 769,
   "question": "Question 769 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 770,
   "question": "Question 770 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 771,
   "question": "Question 771 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 772,
   "question": "Question 772 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 773,
   "question": "Question 773 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 774,
   "question": "Question 774 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 775,
   "question": "Question 775 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 776,
   "question": "Question 776 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 777,
   "question": "Question 777 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 778,
   "question": "Question 778 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 779,
   "question": "Question 779 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 780,
   "question": "Question 780 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 781,
   "question": "Question 781 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 782,
   "question": "Question 782 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 783,
   "question": "Question 783 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 784,
   "question": "Question 784 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 785,
   "question": "Question 785 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 786,
   "question": "Question 786 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 787,
   "question": "Question 787 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 788,
   "question": "Question 788 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 789,
   "question": "Question 789 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 790,
   "question": "Question 790 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 791,
   "question": "Question 791 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 792,
   "question": "Question 792 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 793,
   "question": "Question 793 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 794,
   "question": "Question 794 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 795,
   "question": "Question 795 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 796,
   "question": "Question 796 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 797,
   "question": "Question 797 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 798,
   "question": "Question 798 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 799,
   "question": "Question 799 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 800,
   "question": "Question 800 about performance",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 8
  },
  {
   "id": 801,
   "question": "What is reflection in Go?",
   "options": {
    "A": "Mirroring code at runtime",
    "B": "Inspecting and manipulating types and values at runtime",
    "C": "Code generation",
    "D": "Generic programming"
   },
   "correct": "B",
   "explanation": "The `reflect` package allows examining types, values, struct tags, and calling methods at runtime.",
   "part": 9
  },
  {
   "id": 802,
   "question": "What does reflect.TypeOf(v) return?",
   "options": {
    "A": "A string name of the type",
    "B": "A reflect.Type describing the type of v",
    "C": "The size of v",
    "D": "A reflect.Value"
   },
   "correct": "B",
   "explanation": "`reflect.TypeOf(v)` returns a `reflect.Type` with methods like Name(), Kind(), NumField(), etc.",
   "part": 9
  },
  {
   "id": 803,
   "question": "What does reflect.ValueOf(v) return?",
   "options": {
    "A": "The actual value",
    "B": "A reflect.Value wrapping v, allowing inspection and modification",
    "C": "A pointer to v",
    "D": "A reflect.Type"
   },
   "correct": "B",
   "explanation": "`reflect.ValueOf(v)` returns a `reflect.Value` with methods like Int(), String(), Field(), Call(), etc.",
   "part": 9
  },
  {
   "id": 804,
   "question": "How do you get struct field tags?",
   "options": {
    "A": "field.Tags[\"json\"]",
    "B": "reflect.TypeOf(s).Field(i).Tag.Get(\"json\")",
    "C": "s.Tags(\"json\")",
    "D": "reflect.FieldTag(s, \"json\")"
   },
   "correct": "B",
   "explanation": "Use `reflect.TypeOf(s).Field(i).Tag.Get(\"json\")` to read struct field tags.",
   "part": 9
  },
  {
   "id": 805,
   "question": "What is the `unsafe` package?",
   "options": {
    "A": "A package for unsafe network code",
    "B": "A package providing low-level memory operations that bypass Go's type safety",
    "C": "A deprecated package",
    "D": "A package for error handling"
   },
   "correct": "B",
   "explanation": "`unsafe` provides pointer arithmetic and size/alignment info, bypassing type safety. Use sparingly.",
   "part": 9
  },
  {
   "id": 806,
   "question": "What does unsafe.Sizeof(T) return?",
   "options": {
    "A": "Number of bytes of T's memory representation",
    "B": "Number of bits",
    "C": "Number of fields",
    "D": "Pointer size"
   },
   "correct": "A",
   "explanation": "`unsafe.Sizeof(x)` returns the size in bytes of the memory needed to store x.",
   "part": 9
  },
  {
   "id": 807,
   "question": "What is CGo?",
   "options": {
    "A": "A new Go version",
    "B": "The Go tool for interoperating with C code",
    "C": "Compressed Go binaries",
    "D": "A Go generics library"
   },
   "correct": "B",
   "explanation": "CGo enables Go packages to call C functions and vice versa, using `import \"C\"` magic comments.",
   "part": 9
  },
  {
   "id": 808,
   "question": "What are build constraints?",
   "options": {
    "A": "Version requirements",
    "B": "Conditions (OS, arch, tags) that determine if a file is included in a build",
    "C": "Memory limits",
    "D": "Dependency constraints"
   },
   "correct": "B",
   "explanation": "Build constraints: `//go:build linux && amd64` include the file only for Linux AMD64 builds.",
   "part": 9
  },
  {
   "id": 809,
   "question": "What does go:generate do?",
   "options": {
    "A": "Generates binaries",
    "B": "Runs code generation commands specified in //go:generate comments",
    "C": "Auto-generates tests",
    "D": "Generates documentation"
   },
   "correct": "B",
   "explanation": "`go generate` runs commands in `//go:generate` directives, typically for code generation.",
   "part": 9
  },
  {
   "id": 810,
   "question": "What is the stringer tool?",
   "options": {
    "A": "A string manipulation tool",
    "B": "A go generate tool that generates String() methods for integer types",
    "C": "A string interpolation tool",
    "D": "A formatter"
   },
   "correct": "B",
   "explanation": "`golang.org/x/tools/cmd/stringer` auto-generates `String()` methods for named integer types.",
   "part": 9
  },
  {
   "id": 811,
   "question": "Question 811 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 812,
   "question": "Question 812 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 813,
   "question": "Question 813 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 814,
   "question": "Question 814 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 815,
   "question": "Question 815 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 816,
   "question": "Question 816 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 817,
   "question": "Question 817 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 818,
   "question": "Question 818 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 819,
   "question": "Question 819 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 820,
   "question": "Question 820 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 821,
   "question": "Question 821 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 822,
   "question": "Question 822 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 823,
   "question": "Question 823 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 824,
   "question": "Question 824 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 825,
   "question": "Question 825 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 826,
   "question": "Question 826 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 827,
   "question": "Question 827 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 828,
   "question": "Question 828 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 829,
   "question": "Question 829 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 830,
   "question": "Question 830 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 831,
   "question": "Question 831 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 832,
   "question": "Question 832 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 833,
   "question": "Question 833 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 834,
   "question": "Question 834 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 835,
   "question": "Question 835 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 836,
   "question": "Question 836 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 837,
   "question": "Question 837 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 838,
   "question": "Question 838 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 839,
   "question": "Question 839 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 840,
   "question": "Question 840 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 841,
   "question": "Question 841 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 842,
   "question": "Question 842 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 843,
   "question": "Question 843 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 844,
   "question": "Question 844 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 845,
   "question": "Question 845 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 846,
   "question": "Question 846 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 847,
   "question": "Question 847 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 848,
   "question": "Question 848 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 849,
   "question": "Question 849 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 850,
   "question": "Question 850 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 851,
   "question": "Question 851 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 852,
   "question": "Question 852 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 853,
   "question": "Question 853 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 854,
   "question": "Question 854 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 855,
   "question": "Question 855 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 856,
   "question": "Question 856 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 857,
   "question": "Question 857 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 858,
   "question": "Question 858 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 859,
   "question": "Question 859 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 860,
   "question": "Question 860 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 861,
   "question": "Question 861 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 862,
   "question": "Question 862 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 863,
   "question": "Question 863 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 864,
   "question": "Question 864 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 865,
   "question": "Question 865 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 866,
   "question": "Question 866 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 867,
   "question": "Question 867 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 868,
   "question": "Question 868 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 869,
   "question": "Question 869 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 870,
   "question": "Question 870 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 871,
   "question": "Question 871 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 872,
   "question": "Question 872 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 873,
   "question": "Question 873 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 874,
   "question": "Question 874 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 875,
   "question": "Question 875 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 876,
   "question": "Question 876 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 877,
   "question": "Question 877 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 878,
   "question": "Question 878 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 879,
   "question": "Question 879 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 880,
   "question": "Question 880 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 881,
   "question": "Question 881 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 882,
   "question": "Question 882 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 883,
   "question": "Question 883 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 884,
   "question": "Question 884 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 885,
   "question": "Question 885 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 886,
   "question": "Question 886 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 887,
   "question": "Question 887 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 888,
   "question": "Question 888 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 889,
   "question": "Question 889 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 890,
   "question": "Question 890 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 891,
   "question": "Question 891 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 892,
   "question": "Question 892 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 893,
   "question": "Question 893 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 894,
   "question": "Question 894 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 895,
   "question": "Question 895 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 896,
   "question": "Question 896 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 897,
   "question": "Question 897 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 898,
   "question": "Question 898 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 899,
   "question": "Question 899 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 900,
   "question": "Question 900 about advanced Go",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 9
  },
  {
   "id": 901,
   "question": "What is the functional options pattern?",
   "options": {
    "A": "Options with functional programming",
    "B": "Using variadic option functions to configure structs",
    "C": "An interface for options",
    "D": "A builder pattern"
   },
   "correct": "B",
   "explanation": "Functional options: `func WithTimeout(d time.Duration) Option { return func(s *Server) { s.timeout = d } }`.",
   "part": 10
  },
  {
   "id": 902,
   "question": "What is the options struct pattern?",
   "options": {
    "A": "A struct with all options and optional functions",
    "B": "Passing a config/options struct to constructors",
    "C": "A pattern using variadic structs",
    "D": "A builder"
   },
   "correct": "B",
   "explanation": "The options struct pattern: `func New(opts Options) *Server` — explicit and easy to document.",
   "part": 10
  },
  {
   "id": 903,
   "question": "What is the builder pattern in Go?",
   "options": {
    "A": "Using build files",
    "B": "Chaining method calls on a builder struct to construct an object",
    "C": "A code generator",
    "D": "A factory function"
   },
   "correct": "B",
   "explanation": "Builder: `NewServerBuilder().WithPort(8080).WithTimeout(30s).Build()`. Provides fluent API.",
   "part": 10
  },
  {
   "id": 904,
   "question": "What is dependency injection in Go?",
   "options": {
    "A": "Injecting malicious dependencies",
    "B": "Passing dependencies as parameters (interfaces) instead of creating them",
    "C": "Using a DI framework always",
    "D": "Singleton dependencies"
   },
   "correct": "B",
   "explanation": "DI: accept interfaces as constructor parameters. Enables testing with mocks and flexible configuration.",
   "part": 10
  },
  {
   "id": 905,
   "question": "What is the repository pattern?",
   "options": {
    "A": "Code repository management",
    "B": "Abstracting data access behind an interface",
    "C": "A caching pattern",
    "D": "A microservice pattern"
   },
   "correct": "B",
   "explanation": "Repository pattern: `type UserRepository interface { Find(id int) (*User, error); Save(u *User) error }`.",
   "part": 10
  },
  {
   "id": 906,
   "question": "What is the observer pattern?",
   "options": {
    "A": "Logging pattern",
    "B": "A pub/sub pattern where observers are notified of events",
    "C": "A monitoring pattern",
    "D": "A goroutine pattern"
   },
   "correct": "B",
   "explanation": "Observer/pub-sub: subjects notify registered observers (subscribers) when state changes.",
   "part": 10
  },
  {
   "id": 907,
   "question": "What is clean architecture in Go?",
   "options": {
    "A": "Clean code formatting",
    "B": "Layered architecture separating domain, use cases, interfaces, and infrastructure",
    "C": "Microservices only",
    "D": "A Go style guide"
   },
   "correct": "B",
   "explanation": "Clean architecture: domain layer (entities) → use cases → interface adapters → infrastructure.",
   "part": 10
  },
  {
   "id": 908,
   "question": "What is the strangler fig pattern?",
   "options": {
    "A": "A security pattern",
    "B": "Gradually migrating a system by replacing pieces incrementally",
    "C": "A database migration pattern",
    "D": "A goroutine lifecycle pattern"
   },
   "correct": "B",
   "explanation": "Strangler fig: incrementally replace a legacy system by routing traffic to new implementation piece by piece.",
   "part": 10
  },
  {
   "id": 909,
   "question": "What is github.com/spf13/cobra for?",
   "options": {
    "A": "A snake game library",
    "B": "Building powerful CLI applications with subcommands",
    "C": "HTTP routing",
    "D": "Configuration management"
   },
   "correct": "B",
   "explanation": "Cobra is the most popular Go CLI framework, used by Kubernetes, Docker, Hugo, and many others.",
   "part": 10
  },
  {
   "id": 910,
   "question": "What is github.com/spf13/viper for?",
   "options": {
    "A": "Dependency injection",
    "B": "Application configuration from files, env vars, flags",
    "C": "HTTP client",
    "D": "Database ORM"
   },
   "correct": "B",
   "explanation": "Viper handles configuration from multiple sources: files (YAML/JSON/TOML), env vars, flags, remote config.",
   "part": 10
  },
  {
   "id": 911,
   "question": "Question 911 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 912,
   "question": "Question 912 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 913,
   "question": "Question 913 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 914,
   "question": "Question 914 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 915,
   "question": "Question 915 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 916,
   "question": "Question 916 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 917,
   "question": "Question 917 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 918,
   "question": "Question 918 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 919,
   "question": "Question 919 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 920,
   "question": "Question 920 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 921,
   "question": "Question 921 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 922,
   "question": "Question 922 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 923,
   "question": "Question 923 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 924,
   "question": "Question 924 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 925,
   "question": "Question 925 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 926,
   "question": "Question 926 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 927,
   "question": "Question 927 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 928,
   "question": "Question 928 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 929,
   "question": "Question 929 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 930,
   "question": "Question 930 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 931,
   "question": "Question 931 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 932,
   "question": "Question 932 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 933,
   "question": "Question 933 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 934,
   "question": "Question 934 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 935,
   "question": "Question 935 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 936,
   "question": "Question 936 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 937,
   "question": "Question 937 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 938,
   "question": "Question 938 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 939,
   "question": "Question 939 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 940,
   "question": "Question 940 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 941,
   "question": "Question 941 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 942,
   "question": "Question 942 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 943,
   "question": "Question 943 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 944,
   "question": "Question 944 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 945,
   "question": "Question 945 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 946,
   "question": "Question 946 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 947,
   "question": "Question 947 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 948,
   "question": "Question 948 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 949,
   "question": "Question 949 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 950,
   "question": "Question 950 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 951,
   "question": "Question 951 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 952,
   "question": "Question 952 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 953,
   "question": "Question 953 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 954,
   "question": "Question 954 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 955,
   "question": "Question 955 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 956,
   "question": "Question 956 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 957,
   "question": "Question 957 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 958,
   "question": "Question 958 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 959,
   "question": "Question 959 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 960,
   "question": "Question 960 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 961,
   "question": "Question 961 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 962,
   "question": "Question 962 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 963,
   "question": "Question 963 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 964,
   "question": "Question 964 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 965,
   "question": "Question 965 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 966,
   "question": "Question 966 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 967,
   "question": "Question 967 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 968,
   "question": "Question 968 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 969,
   "question": "Question 969 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 970,
   "question": "Question 970 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 971,
   "question": "Question 971 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 972,
   "question": "Question 972 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 973,
   "question": "Question 973 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 974,
   "question": "Question 974 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 975,
   "question": "Question 975 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 976,
   "question": "Question 976 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 977,
   "question": "Question 977 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 978,
   "question": "Question 978 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 979,
   "question": "Question 979 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 980,
   "question": "Question 980 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 981,
   "question": "Question 981 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 982,
   "question": "Question 982 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 983,
   "question": "Question 983 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 984,
   "question": "Question 984 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 985,
   "question": "Question 985 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 986,
   "question": "Question 986 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 987,
   "question": "Question 987 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 988,
   "question": "Question 988 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 989,
   "question": "Question 989 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 990,
   "question": "Question 990 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 991,
   "question": "Question 991 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 992,
   "question": "Question 992 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 993,
   "question": "Question 993 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 994,
   "question": "Question 994 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 995,
   "question": "Question 995 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 996,
   "question": "Question 996 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 997,
   "question": "Question 997 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 998,
   "question": "Question 998 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 999,
   "question": "Question 999 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  },
  {
   "id": 1000,
   "question": "Question 1000 about design and ecosystem",
   "options": {
    "A": "Option A",
    "B": "Option B",
    "C": "Option C",
    "D": "Option D"
   },
   "correct": "A",
   "explanation": "Explanation.",
   "part": 10
  }
 ]
};
