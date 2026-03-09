#!/usr/bin/env python3
"""
Generate all 168 lesson notebooks for learn-golang-from-scratch.
6 months × 4 weeks × 7 days = 168 .ipynb files
Usage: python generate_lessons.py
"""
import json, os, sys
sys.stdout.reconfigure(encoding='utf-8')

BASE = os.path.dirname(os.path.abspath(__file__))

def nb(cells):
    return {
        "cells": cells,
        "metadata": {
            "kernelspec": {
                "display_name": "Go (gonb)",
                "language": "go",
                "name": "gonb"
            },
            "language_info": {
                "codemirror_mode": "",
                "file_extension": ".go",
                "mimetype": "text/x-go",
                "name": "go",
                "version": "1.22"
            }
        },
        "nbformat": 4,
        "nbformat_minor": 5
    }

def md(text): return {"cell_type":"markdown","metadata":{},"source":text}
def code(text): return {"cell_type":"code","execution_count":None,"metadata":{},"outputs":[],"source":text}

def save(path, notebook):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(notebook, f, ensure_ascii=False, indent=1)
    print(f"  Created: {os.path.basename(path)}")

# ─────────────────────────────────────────────────────────────────────────────
# MONTH 1 — FOUNDATIONS
# ─────────────────────────────────────────────────────────────────────────────
def month01_week01():
    base = os.path.join(BASE, "month-01-foundations", "week-01")

    # Day 1 — Hello, Go!
    save(os.path.join(base, "day-01-hello-go.ipynb"), nb([
        md("# 🐹 Day 1: Hello, Go!\n\nWelcome to your Go journey! Today we cover:\n- What is Go and why learn it?\n- Setting up your environment\n- Your first Go program\n- `fmt.Println` and output formatting\n- The `go run` and `go build` commands\n\n---"),
        md("## 🤔 What is Go?\n\nGo (also called Golang) is an open-source programming language created at Google in 2009 by Robert Griesemer, Rob Pike, and Ken Thompson.\n\n**Go's core goals:**\n- **Simple** — easy to learn, read, and write\n- **Fast** — compiled, statically typed, near C performance\n- **Safe** — garbage collected, strongly typed\n- **Concurrent** — goroutines and channels built in\n\nGo powers Docker, Kubernetes, Terraform, CockroachDB, and countless cloud-native systems."),
        md("## 🛠️ Setting Up Go\n\n1. **Install Go** from [go.dev/dl](https://go.dev/dl/) — pick the latest stable version.\n2. **Verify installation:**\n   ```bash\n   go version       # e.g. go version go1.22.0 windows/amd64\n   go env GOPATH    # your workspace\n   ```\n3. **Install the Jupyter Go kernel (gonb):**\n   ```bash\n   go install github.com/janpfeifer/gonb@latest\n   go install golang.org/x/tools/cmd/goimports@latest\n   gonb --install\n   ```\n4. **VS Code:** Install the **Go extension** by the Go Team at Google.\n\n| Tool | Purpose |\n|------|---------|\n| `go` | Compiler, builder, test runner, formatter, module manager |\n| `gofmt` | Auto-format Go code (opinionated, no arguments!) |\n| `gopls` | Language server for IDE features |\n| `go vet` | Static analysis — catches common bugs |"),
        md("## 📦 Your First Go Program\n\nIn Go, every program lives in a **package**. The entry point is `package main` with a `func main()`."),
        code('package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("Hello, World!")\n}'),
        md("### Running your program\n```bash\n# Run directly (no separate compile step)\ngo run main.go\n\n# Compile to an executable\ngo build -o hello main.go\n./hello\n\n# Format code (always do this!)\ngofmt -w main.go\n\n# Check for issues\ngo vet main.go\n```"),
        md("## 📝 fmt.Println and Friends\n\nThe `fmt` package provides formatted I/O. It's the most used package in Go."),
        code('package main\n\nimport "fmt"\n\nfunc main() {\n\t// Println adds a newline\n\tfmt.Println("Hello, Gopher!")\n\n\t// Print does NOT add a newline\n\tfmt.Print("Go ")\n\tfmt.Print("is ")\n\tfmt.Println("awesome!")\n\n\t// Printf — C-style formatting\n\tname := "World"\n\tyear := 2026\n\tfmt.Printf("Hello, %s! It\'s %d.\\n", name, year)\n\n\t// Sprintf — returns a string (does not print)\n\ts := fmt.Sprintf("Pi is approximately %.4f", 3.14159)\n\tfmt.Println(s)\n}'),
        md("## 🎯 Format Verbs\n\n| Verb | Meaning | Example |\n|------|---------|---------|\n| `%v` | Default format | `fmt.Printf(\"%v\", 42)` → `42` |\n| `%T` | Type of value | `fmt.Printf(\"%T\", 3.14)` → `float64` |\n| `%d` | Integer (base 10) | `fmt.Printf(\"%d\", 255)` → `255` |\n| `%b` | Binary | `fmt.Printf(\"%b\", 10)` → `1010` |\n| `%x` | Hexadecimal | `fmt.Printf(\"%x\", 255)` → `ff` |\n| `%f` | Float | `fmt.Printf(\"%.2f\", 3.14159)` → `3.14` |\n| `%s` | String | `fmt.Printf(\"%s\", \"hi\")` → `hi` |\n| `%q` | Quoted string | `fmt.Printf(\"%q\", \"hi\")` → `\"hi\"` |\n| `%p` | Pointer | `fmt.Printf(\"%p\", &x)` → `0xc000...` |"),
        code('package main\n\nimport "fmt"\n\nfunc main() {\n\t// Width and alignment\n\tfmt.Printf("|%10s|\\n", "right")   // right-aligned\n\tfmt.Printf("|%-10s|\\n", "left")   // left-aligned\n\tfmt.Printf("|%010d|\\n", 42)       // zero-padded\n\n\t// Different number bases\n\tn := 255\n\tfmt.Printf("Decimal:  %d\\n", n)\n\tfmt.Printf("Binary:   %b\\n", n)\n\tfmt.Printf("Octal:    %o\\n", n)\n\tfmt.Printf("Hex:      %x\\n", n)\n\tfmt.Printf("Hex(0x):  %#x\\n", n)\n\n\t// Floats\n\tpi := 3.14159265\n\tfmt.Printf("%.2f\\n", pi)  // 3.14\n\tfmt.Printf("%e\\n", pi)    // scientific notation\n}'),
        md("## 🔤 Go Modules — Your Project's Foundation\n\nEvery modern Go project uses **modules** (introduced in Go 1.11):\n```bash\n# Create a new module (run in your project directory)\nmkdir my-project && cd my-project\ngo mod init github.com/yourname/my-project\n\n# This creates go.mod:\nmodule github.com/yourname/my-project\ngo 1.22\n```\n\nThe `go.mod` file tracks your module name and dependencies — like `package.json` in Node.js or `Cargo.toml` in Rust."),
        md("## 🏋️ Exercises"),
        code('// Exercise 1: Print your name, the current year, and your learning goal\n// Use fmt.Printf with proper format verbs\n\n// YOUR CODE HERE'),
        code('// Exercise 2: Print a formatted table like:\n// | Language | Year Created | Primary Use     |\n// | Go       | 2009         | Cloud/Systems   |\n// | Rust     | 2015         | Systems/Safety  |\n// | Python   | 1991         | Data/Scripting  |\n// Use alignment format verbs\n\n// YOUR CODE HERE'),
        code('// Exercise 3: Use fmt.Sprintf to build and print a "business card" string:\n// Name: Your Name\n// Lang: Go 1.22\n// Goal: Master Go in 6 months\n\n// YOUR CODE HERE'),
        md("## 🎯 Key Takeaways\n\n1. Go is a **compiled, statically typed** language built for simplicity and performance\n2. Every Go program starts with `package main` and `func main()`\n3. `fmt.Println` adds a newline; `fmt.Print` does not; `fmt.Printf` uses format verbs\n4. `fmt.Sprintf` **returns** a formatted string instead of printing it\n5. Go uses **modules** (`go mod init`) for project and dependency management\n6. `go run` = compile + run; `go build` = compile only; `gofmt` = auto-format\n7. Format verbs: `%v` (default), `%d` (int), `%f` (float), `%s` (string), `%T` (type)\n\n---\n**Tomorrow:** Variables, mutability, constants, and type inference! 🚀")
    ]))

    # Day 2 — Variables
    save(os.path.join(base, "day-02-variables.ipynb"), nb([
        md("# 🐹 Day 2: Variables, Constants & Type Inference\n\nToday we cover:\n- Declaring variables with `var` and `:=`\n- Zero values — Go's default initialization\n- Constants with `const` and `iota`\n- Type inference\n- Multiple assignment\n\n---"),
        md("## 📦 Declaring Variables\n\nGo has two ways to declare variables:\n\n1. **`var` declaration** — explicit, works anywhere\n2. **Short variable declaration `:=`** — concise, only inside functions"),
        code('package main\n\nimport "fmt"\n\n// Package-level variables must use var\nvar globalMessage = "I am global"\n\nfunc main() {\n\t// var with explicit type\n\tvar name string = "Alice"\n\n\t// var with type inference\n\tvar age = 30\n\n\t// var without value (zero value)\n\tvar score int     // zero value: 0\n\tvar active bool   // zero value: false\n\tvar label string  // zero value: ""\n\n\t// Short declaration := (only inside functions)\n\tcity := "London"\n\ttemperature := 22.5\n\n\tfmt.Println(name, age, score, active, label)\n\tfmt.Println(city, temperature)\n\tfmt.Println(globalMessage)\n}'),
        md("## ⚡ Zero Values\n\nIn Go, every variable is initialized to its **zero value** — there are no uninitialized variables!\n\n| Type | Zero Value |\n|------|------------|\n| `int`, `int8`, `int16`, `int32`, `int64` | `0` |\n| `uint`, `uint8`, `uint16`, `uint32`, `uint64` | `0` |\n| `float32`, `float64` | `0.0` |\n| `bool` | `false` |\n| `string` | `\"\"` (empty string) |\n| pointers, slices, maps, channels, functions | `nil` |\n\nThis is one of Go's most important safety features — no garbage values!"),
        code('package main\n\nimport "fmt"\n\nfunc main() {\n\tvar i int\n\tvar f float64\n\tvar b bool\n\tvar s string\n\n\tfmt.Printf("int:     %v\\n", i)  // 0\n\tfmt.Printf("float64: %v\\n", f)  // 0\n\tfmt.Printf("bool:    %v\\n", b)  // false\n\tfmt.Printf("string:  %q\\n", s)  // "" (quoted empty string)\n\n\t// This always works — no "undefined variable" crashes\n\tfmt.Printf("Sum: %d\\n", i+10)\n}'),
        md("## 🔢 Multiple Assignment\n\nGo allows declaring and assigning multiple variables at once."),
        code('package main\n\nimport "fmt"\n\nfunc main() {\n\t// Multiple var declarations (block form)\n\tvar (\n\t\tfirstName = "Bob"\n\t\tlastName  = "Smith"\n\t\tage       = 25\n\t)\n\n\t// Multiple short declarations\n\tx, y, z := 1, 2, 3\n\n\t// Swap values elegantly!\n\tx, y = y, x\n\n\t// Multiple return from function\n\tquotient, remainder := divide(17, 5)\n\n\tfmt.Println(firstName, lastName, age)\n\tfmt.Println(x, y, z)\n\tfmt.Printf("17 / 5 = %d remainder %d\\n", quotient, remainder)\n}\n\nfunc divide(a, b int) (int, int) {\n\treturn a / b, a % b\n}'),
        md("## 🏛️ Constants and iota\n\nConstants are declared with `const` and must be known at compile time."),
        code('package main\n\nimport "fmt"\n\n// Typed constant\nconst Pi = 3.14159265358979\n\n// Untyped constant (more flexible)\nconst MaxRetries = 5\n\n// Constant block\nconst (\n\tStatusOK       = 200\n\tStatusNotFound = 404\n\tStatusError    = 500\n)\n\n// iota — auto-incrementing integer constant\ntype Direction int\n\nconst (\n\tNorth Direction = iota // 0\n\tEast                   // 1\n\tSouth                  // 2\n\tWest                   // 3\n)\n\n// iota with expressions\nconst (\n\t_  = iota             // skip 0\n\tKB = 1 << (10 * iota) // 1 << 10 = 1024\n\tMB                    // 1 << 20\n\tGB                    // 1 << 30\n)\n\nfunc main() {\n\tfmt.Println("Pi:", Pi)\n\tfmt.Println("Max retries:", MaxRetries)\n\tfmt.Println("North:", North, "East:", East, "South:", South, "West:", West)\n\tfmt.Printf("KB=%d MB=%d GB=%d\\n", KB, MB, GB)\n}'),
        md("## 🏋️ Exercises"),
        code('// Exercise 1: Declare variables for a person: name (string), age (int),\n// height (float64), and isEmployed (bool). Print them using a formatted template.\n\n// YOUR CODE HERE'),
        code('// Exercise 2: Demonstrate zero values by declaring variables without\n// initializing them, then printing their zero values with %v and %T\n\n// YOUR CODE HERE'),
        code('// Exercise 3: Create a const block using iota to represent the days of the week\n// (Monday=1 through Sunday=7). Print each day.\n\n// YOUR CODE HERE'),
        code('// Exercise 4: Write a function that swaps two integers and test it\n// Hint: Go allows multiple return values!\n\n// YOUR CODE HERE'),
        md("## 🎯 Key Takeaways\n\n1. **`var`** = explicit declaration (works at package or function level)\n2. **`:=`** = short declaration (only inside functions)\n3. **Zero values** — all variables start initialized; no garbage values\n4. **`const`** — compile-time constants; use `iota` for auto-incrementing enums\n5. Multiple assignment: `x, y = y, x` — the cleanest swap!\n6. `var` blocks group related declarations cleanly\n7. Go **does not allow unused variables** — if you declare it, use it!\n\n---\n**Tomorrow:** Go's type system — integers, floats, booleans, and more! 🚀")
    ]))

    # Day 3 — Data Types
    save(os.path.join(base, "day-03-data-types.ipynb"), nb([
        md("# 🐹 Day 3: Data Types\n\nToday we cover:\n- Integer types (int, uint, int8/16/32/64)\n- Floating-point (float32, float64)\n- Boolean\n- Complex numbers\n- Type conversions\n- Checking types with `%T`\n\n---"),
        md("## 🔢 Integer Types\n\nGo has both **signed** and **unsigned** integers in multiple sizes:\n\n| Type | Size | Range |\n|------|------|-------|\n| `int8` | 8-bit | -128 to 127 |\n| `int16` | 16-bit | -32,768 to 32,767 |\n| `int32` (`rune`) | 32-bit | -2.1B to 2.1B |\n| `int64` | 64-bit | -9.2 × 10¹⁸ to 9.2 × 10¹⁸ |\n| `int` | platform | 32 or 64-bit |\n| `uint8` (`byte`) | 8-bit | 0 to 255 |\n| `uint16`/`uint32`/`uint64`/`uint` | | unsigned versions |\n| `uintptr` | | stores a pointer value |\n\n**Use `int` by default** — only choose specific sizes when you have a good reason (e.g., interoperating with C, binary protocols, memory efficiency)."),
        code('package main\n\nimport (\n\t"fmt"\n\t"math"\n)\n\nfunc main() {\n\t// Default int (platform-dependent: 32 or 64-bit)\n\tvar x int = 42\n\n\t// Specific sizes\n\tvar a int8 = 127\n\tvar b int32 = 2_147_483_647\n\tvar c int64 = 9_223_372_036_854_775_807\n\n\t// Underscores for readability (Go 1.13+)\n\tpopulation := 8_100_000_000\n\n\t// Max values from math package\n\tfmt.Println("int8 max:", math.MaxInt8)   // 127\n\tfmt.Println("int32 max:", math.MaxInt32) // 2,147,483,647\n\tfmt.Println("int64 max:", math.MaxInt64)\n\n\tfmt.Println(x, a, b, c, population)\n}'),
        md("## 🌊 Floating-Point Types"),
        code('package main\n\nimport (\n\t"fmt"\n\t"math"\n)\n\nfunc main() {\n\t// float64 is the default (and preferred) float\n\tvar pi float64 = 3.141592653589793\n\n\t// float32 — less precision, less memory\n\tvar e float32 = 2.718281\n\n\t// Scientific notation\n\tavogadro := 6.022e23\n\telectron := 9.109e-31\n\n\t// Special values\n\tfmt.Println("Infinity:", math.Inf(1))\n\tfmt.Println("NaN:", math.NaN())\n\tfmt.Println("IsNaN:", math.IsNaN(math.NaN()))\n\n\t// Precision comparison\n\tfmt.Printf("float64 pi: %.15f\\n", pi)\n\tfmt.Printf("float32 e:  %.7f\\n", e)\n\tfmt.Println(avogadro, electron)\n}'),
        md("## ✅ Boolean & Comparison"),
        code('package main\n\nimport "fmt"\n\nfunc main() {\n\tvar isActive bool = true\n\tisReady := false\n\n\t// Boolean operators\n\tfmt.Println(true && false)  // AND\n\tfmt.Println(true || false)  // OR\n\tfmt.Println(!true)          // NOT\n\n\t// Comparison operators return bool\n\tx, y := 10, 20\n\tfmt.Println(x < y)   // true\n\tfmt.Println(x == y)  // false\n\tfmt.Println(x != y)  // true\n\n\t// Go does NOT support non-bool in conditions!\n\t// if x { ... }       // COMPILE ERROR if x is int\n\t// if x != 0 { ... }  // Correct Go idiom\n\n\tfmt.Println(isActive, isReady)\n}'),
        md("## 🔄 Type Conversion\n\nGo has **no implicit type conversions**. All conversions must be explicit. This prevents many subtle bugs."),
        code('package main\n\nimport "fmt"\n\nfunc main() {\n\tvar i int = 42\n\tvar f float64 = float64(i) // explicit conversion\n\tvar u uint = uint(f)\n\n\t// int to string (rune interpretation!)\n\t// string(65) = "A" (NOT "65"!) — it converts the rune value\n\tr := rune(65)\n\tfmt.Println(string(r)) // "A"\n\n\t// To convert a number to its string representation:\n\t// Use fmt.Sprintf or strconv.Itoa\n\ts := fmt.Sprintf("%d", i) // "42"\n\n\tfmt.Println(i, f, u, s)\n\n\t// Type mismatch — these WON\'T compile:\n\t// var x int = 3.14       // cannot use 3.14 as int\n\t// var y int = int32(5)   // cannot use int32 as int\n\n\t// Correct:\n\tvar x int = int(3.14) // truncates to 3\n\tfmt.Println(x)\n}'),
        md("## 🏋️ Exercises"),
        code('// Exercise 1: Declare variables of each numeric type (int8, int32, int64,\n// float32, float64) and print them with their type using %T\n\n// YOUR CODE HERE'),
        code('// Exercise 2: Write a temperature converter:\n// Given celsius float64, compute fahrenheit and kelvin\n// Formula: F = C*9/5 + 32, K = C + 273.15\n\n// YOUR CODE HERE'),
        code('// Exercise 3: Demonstrate integer overflow by adding 1 to math.MaxInt8\n// What happens? (Hint: use int8 explicitly)\n\n// YOUR CODE HERE'),
        md("## 🎯 Key Takeaways\n\n1. Go has many integer types — use `int` by default\n2. `float64` is the default and preferred floating-point type\n3. **No implicit conversions** — all type conversions are explicit: `float64(x)`\n4. `byte` = `uint8`, `rune` = `int32` (Unicode code point)\n5. `string(65)` gives `\"A\"` (rune), not `\"65\"` — use `fmt.Sprintf` or `strconv` for number→string\n6. Go enforces all conditions are `bool` — no truthy/falsy values\n\n---\n**Tomorrow:** Strings in Go — the `string` type, runes, and the `strings` package! 🚀")
    ]))

    # Day 4 — Strings
    save(os.path.join(base, "day-04-strings.ipynb"), nb([
        md("# 🐹 Day 4: Strings & Runes\n\nToday we cover:\n- Go strings — immutable byte slices\n- Runes and Unicode\n- Common string operations\n- `strings` package\n- `strings.Builder` for efficient concatenation\n- `strconv` package\n\n---"),
        md("## 📝 Go Strings\n\nIn Go, a `string` is an **immutable sequence of bytes** (UTF-8 encoded). Key facts:\n- Strings are **immutable** — you cannot change individual bytes\n- Use **double quotes** `\"\"` for regular strings\n- Use **backticks** `` ` `` for raw string literals (no escape sequences)"),
        code('package main\n\nimport "fmt"\n\nfunc main() {\n\t// Regular string\n\ts := "Hello, 🐹 Gopher!"\n\n\t// Raw string literal (backticks) — newlines and \\ are literal\n\traw := `This is a\n  multiline\n  raw string\n  with a backslash: \\n`\n\n\t// String length in bytes (not characters!)\n\tfmt.Println("Length in bytes:", len(s))  // 20 (emoji = 4 bytes)\n\n\t// Access bytes (NOT characters for Unicode!)\n\tfmt.Printf("First byte: %d (%c)\\n", s[0], s[0])  // 72 (H)\n\n\t// Concatenation\n\tgreeting := "Hello" + ", " + "World!"\n\tfmt.Println(greeting)\n\tfmt.Println(raw)\n}'),
        md("## 🌍 Runes and Unicode\n\nA **rune** (`int32`) represents a single Unicode code point. Use `[]rune` or `range` to iterate over characters correctly."),
        code('package main\n\nimport "fmt"\n\nfunc main() {\n\ts := "Hello, 🌍"\n\n\t// Byte iteration — raw bytes (WRONG for Unicode characters)\n\tfmt.Println("=== Byte iteration ===")\n\tfor i, b := range []byte(s) {\n\t\tfmt.Printf("  [%d] byte=%d\\n", i, b)\n\t}\n\n\t// Rune iteration — Unicode code points (CORRECT)\n\tfmt.Println("=== Rune iteration ===")\n\tfor i, r := range s {\n\t\tfmt.Printf("  [%d] rune=%d char=%c\\n", i, r, r)\n\t}\n\n\t// Convert to []rune for indexed access\n\trunes := []rune(s)\n\tfmt.Println("Char count:", len(runes)) // 8\n\tfmt.Println("Last char:", string(runes[len(runes)-1])) // 🌍\n}'),
        md("## 🔧 The `strings` Package\n\nThe `strings` package is your go-to for string manipulation."),
        code('package main\n\nimport (\n\t"fmt"\n\t"strings"\n)\n\nfunc main() {\n\ts := "  Hello, Go World!  "\n\n\t// Case\n\tfmt.Println(strings.ToUpper(s))\n\tfmt.Println(strings.ToLower(s))\n\tfmt.Println(strings.Title("hello world")) // Hello World\n\n\t// Trimming\n\tfmt.Printf("%q\\n", strings.TrimSpace(s))  // "Hello, Go World!"\n\tfmt.Printf("%q\\n", strings.Trim("***hi***", "*")) // "hi"\n\n\t// Searching\n\tfmt.Println(strings.Contains(s, "Go"))   // true\n\tfmt.Println(strings.HasPrefix(s, "  H")) // true\n\tfmt.Println(strings.HasSuffix(s, "!  ")) // true\n\tfmt.Println(strings.Count(s, "l"))        // 3\n\tfmt.Println(strings.Index(s, "Go"))       // position\n\n\t// Splitting and joining\n\tparts := strings.Split("a,b,c,d", ",")\n\tfmt.Println(parts)                             // [a b c d]\n\tfmt.Println(strings.Join(parts, " | "))        // a | b | c | d\n\n\t// Replace\n\tfmt.Println(strings.Replace(s, "Go", "Golang", -1)) // replace all\n\tfmt.Println(strings.ReplaceAll(s, "l", "L"))\n}'),
        md("## ⚡ strings.Builder — Efficient Concatenation\n\nNever use `+=` in a loop for strings — each `+` creates a new string. Use `strings.Builder` instead."),
        code('package main\n\nimport (\n\t"fmt"\n\t"strings"\n)\n\nfunc main() {\n\t// BAD: creates n intermediate strings\n\t// var result string\n\t// for i := 0; i < 1000; i++ { result += "x" }\n\n\t// GOOD: O(n) with strings.Builder\n\tvar b strings.Builder\n\tfor i := 0; i < 5; i++ {\n\t\tfmt.Fprintf(&b, "item%d ", i)\n\t}\n\tfmt.Println(b.String())\n\n\t// Also available: bytes.Buffer (similar, more methods)\n\t// WriteString, WriteByte, WriteRune, Reset, Len, etc.\n\tb.Reset()\n\tb.WriteString("Hello")\n\tb.WriteString(", ")\n\tb.WriteString("Gopher!")\n\tfmt.Println(b.String())\n}'),
        md("## 🔢 strconv — Converting Between Strings and Numbers"),
        code('package main\n\nimport (\n\t"fmt"\n\t"strconv"\n)\n\nfunc main() {\n\t// int → string\n\tn := 42\n\ts := strconv.Itoa(n)\n\tfmt.Printf("%q (type: %T)\\n", s, s) // "42" (type: string)\n\n\t// string → int\n\tnum, err := strconv.Atoi("123")\n\tif err != nil {\n\t\tfmt.Println("Error:", err)\n\t} else {\n\t\tfmt.Println("Parsed:", num)\n\t}\n\n\t// Bad input\n\t_, err = strconv.Atoi("abc")\n\tfmt.Println("Error:", err)\n\n\t// float → string\n\tf := 3.14159\n\tfs := strconv.FormatFloat(f, \'f\', 2, 64) // "3.14"\n\tfmt.Println(fs)\n\n\t// string → float\n\tparsed, _ := strconv.ParseFloat("2.718", 64)\n\tfmt.Println(parsed)\n\n\t// bool\n\tfmt.Println(strconv.FormatBool(true))   // "true"\n\tfmt.Println(strconv.ParseBool("false")) // false <nil>\n}'),
        md("## 🏋️ Exercises"),
        code('// Exercise 1: Write a function isPalindrome(s string) bool that returns true\n// if a string reads the same forwards and backwards (case-insensitive)\n// Test with: "racecar", "hello", "A man a plan a canal Panama"\n\n// YOUR CODE HERE'),
        code('// Exercise 2: Write a word frequency counter:\n// Given a sentence, count how many times each word appears\n// Hint: strings.Fields splits on whitespace\n\n// YOUR CODE HERE'),
        code('// Exercise 3: Use strings.Builder to build a formatted CSV row from\n// a slice of strings. Each field should be quoted if it contains a comma.\n\n// YOUR CODE HERE'),
        md("## 🎯 Key Takeaways\n\n1. Go strings are **immutable byte slices** encoded in UTF-8\n2. `len(s)` = **bytes**, not characters. Use `len([]rune(s))` for character count\n3. Use `range` over a string to iterate **runes** (Unicode characters) correctly\n4. The `strings` package: `Contains`, `Split`, `Join`, `TrimSpace`, `Replace`, `ToUpper`\n5. Use `strings.Builder` for efficient string building in loops\n6. `strconv.Itoa`/`strconv.Atoi` for int↔string; `strconv.ParseFloat` for float\n7. Raw strings (backticks) are perfect for multi-line text and regex patterns\n\n---\n**Tomorrow:** Arrays, Slices — Go's most powerful data structures! 🚀")
    ]))

    # Day 5 — Arrays & Slices
    save(os.path.join(base, "day-05-arrays-slices.ipynb"), nb([
        md("# 🐹 Day 5: Arrays & Slices\n\nToday we cover:\n- Arrays (fixed-size, value type)\n- Slices (dynamic, reference type)\n- `make`, `append`, `copy`\n- Slice internals (length, capacity)\n- Common slice patterns\n- 2D slices\n\n---"),
        md("## 📏 Arrays\n\nArrays in Go have a **fixed length** that is part of their type. `[3]int` and `[4]int` are different types! Arrays are **value types** — they are copied on assignment."),
        code('package main\n\nimport "fmt"\n\nfunc main() {\n\t// Array declaration\n\tvar arr [5]int           // zero-initialized\n\tprimes := [5]int{2, 3, 5, 7, 11}\n\tcolors := [3]string{"red", "green", "blue"}\n\n\t// Let compiler count: [...]\n\tdays := [...]string{"Mon", "Tue", "Wed", "Thu", "Fri"}\n\n\t// Access and modify\n\tarr[0] = 10\n\tarr[4] = 50\n\n\tfmt.Println(primes)        // [2 3 5 7 11]\n\tfmt.Println(colors[1])     // green\n\tfmt.Println(len(days))     // 5\n\n\t// Arrays are VALUE types — assignment copies!\n\ta := [3]int{1, 2, 3}\n\tb := a   // full copy\n\tb[0] = 99\n\tfmt.Println("a:", a) // [1 2 3] — unchanged!\n\tfmt.Println("b:", b) // [99 2 3]\n}'),
        md("## 🍕 Slices — Go's Dynamic Arrays\n\nSlices are the workhorse of Go. A slice is a **view into an underlying array** with three components:\n- `ptr` — pointer to the first element\n- `len` — number of elements\n- `cap` — capacity (elements from ptr to end of array)"),
        code('package main\n\nimport "fmt"\n\nfunc main() {\n\t// Create slice with a literal\n\tnums := []int{1, 2, 3, 4, 5}\n\n\t// Create with make(type, len, cap)\n\ts := make([]int, 3, 5) // len=3, cap=5\n\n\t// Nil slice (zero value)\n\tvar ns []int\n\tfmt.Println(ns == nil)  // true\n\tfmt.Println(len(ns), cap(ns)) // 0 0\n\n\t// Slicing — creates a VIEW (shares memory!)\n\tfull := []int{0, 1, 2, 3, 4, 5, 6, 7, 8, 9}\n\tpart := full[2:5]  // [2 3 4] — indices 2,3,4\n\tfmt.Println(len(part), cap(part))  // 3, 8\n\n\t// Modifying part MODIFIES full!\n\tpart[0] = 99\n\tfmt.Println(full) // [0 1 99 3 4 5 6 7 8 9]\n\n\tfmt.Println(nums)\n\tfmt.Println(s, len(s), cap(s))\n}'),
        code('package main\n\nimport "fmt"\n\nfunc main() {\n\t// append — grows slice as needed\n\tvar s []int\n\tfor i := 0; i < 5; i++ {\n\t\ts = append(s, i*i)\n\t\tfmt.Printf("len=%d cap=%d %v\\n", len(s), cap(s), s)\n\t}\n\n\t// Append multiple elements\n\ts = append(s, 100, 200, 300)\n\n\t// Append a slice to another slice\n\tmore := []int{400, 500}\n\ts = append(s, more...)  // ... unpacks the slice\n\n\tfmt.Println(s)\n\n\t// copy — independent copy\n\tsrc := []int{1, 2, 3, 4, 5}\n\tdst := make([]int, len(src))\n\tn := copy(dst, src)\n\tfmt.Printf("Copied %d elements: %v\\n", n, dst)\n\tdst[0] = 99\n\tfmt.Println("src unchanged:", src)\n}'),
        md("## 🔧 Common Slice Patterns"),
        code('package main\n\nimport "fmt"\n\nfunc main() {\n\t// Delete element at index i (order matters)\n\ts := []int{1, 2, 3, 4, 5}\n\ti := 2\n\ts = append(s[:i], s[i+1:]...)\n\tfmt.Println("After delete:", s) // [1 2 4 5]\n\n\t// Delete without preserving order (faster)\n\ts2 := []int{1, 2, 3, 4, 5}\n\ts2[i] = s2[len(s2)-1]\n\ts2 = s2[:len(s2)-1]\n\tfmt.Println("Fast delete:", s2)\n\n\t// Filter (keep evens)\n\tnums := []int{1, 2, 3, 4, 5, 6, 7, 8}\n\tvar evens []int\n\tfor _, n := range nums {\n\t\tif n%2 == 0 {\n\t\t\tevens = append(evens, n)\n\t\t}\n\t}\n\tfmt.Println("Evens:", evens)\n\n\t// Reverse in place\n\tfor lo, hi := 0, len(nums)-1; lo < hi; lo, hi = lo+1, hi-1 {\n\t\tnums[lo], nums[hi] = nums[hi], nums[lo]\n\t}\n\tfmt.Println("Reversed:", nums)\n}'),
        md("## 🏋️ Exercises"),
        code('// Exercise 1: Write a function sum(nums []int) int that returns the sum\n// of all elements. Test it with various slices.\n\n// YOUR CODE HERE'),
        code('// Exercise 2: Write a function unique(s []string) []string that returns\n// a new slice with duplicates removed, preserving order.\n\n// YOUR CODE HERE'),
        code('// Exercise 3: Implement a simple stack using a slice:\n// Push(x int), Pop() (int, bool), Peek() (int, bool), IsEmpty() bool\n\n// YOUR CODE HERE'),
        md("## 🎯 Key Takeaways\n\n1. **Arrays** are fixed-size value types; **slices** are dynamic reference types\n2. A slice has three components: pointer, length, and capacity\n3. Slicing creates a **view** — modifications affect the underlying array!\n4. Use `copy` to create truly independent slices\n5. `append` may allocate a new array (capacity doubles) — always capture the result: `s = append(s, x)`\n6. Nil slices are safe to `append` to and `range` over\n7. Use `s[a:b]` (exclusive end), `s[:b]`, `s[a:]`, `s[:]` for slicing\n\n---\n**Tomorrow:** Functions — Go's building blocks! 🚀")
    ]))

    # Day 6 — Functions
    save(os.path.join(base, "day-06-functions.ipynb"), nb([
        md("# 🐹 Day 6: Functions\n\nToday we cover:\n- Function declaration\n- Multiple return values\n- Named return values\n- Variadic functions\n- Functions as values\n- Defer\n\n---"),
        md("## ⚙️ Function Basics"),
        code('package main\n\nimport "fmt"\n\n// Basic function\nfunc greet(name string) string {\n\treturn "Hello, " + name + "!"\n}\n\n// Multiple parameters of same type\nfunc add(x, y int) int {\n\treturn x + y\n}\n\n// Multiple return values (idiomatic Go!)\nfunc divide(a, b float64) (float64, error) {\n\tif b == 0 {\n\t\treturn 0, fmt.Errorf("division by zero")\n\t}\n\treturn a / b, nil\n}\n\nfunc main() {\n\tfmt.Println(greet("Gopher"))\n\tfmt.Println(add(3, 4))\n\n\tresult, err := divide(10, 3)\n\tif err != nil {\n\t\tfmt.Println("Error:", err)\n\t} else {\n\t\tfmt.Printf("%.4f\\n", result)\n\t}\n\n\t// Ignore a return value with _\n\t_, err2 := divide(10, 0)\n\tfmt.Println("Error:", err2)\n}'),
        md("## 🏷️ Named Return Values"),
        code('package main\n\nimport "fmt"\n\n// Named returns — useful for documentation and defer\nfunc minMax(arr []int) (min, max int) {\n\tmin, max = arr[0], arr[0]\n\tfor _, v := range arr[1:] {\n\t\tif v < min {\n\t\t\tmin = v\n\t\t}\n\t\tif v > max {\n\t\t\tmax = v\n\t\t}\n\t}\n\treturn // "naked" return — returns min and max\n}\n\nfunc main() {\n\tlo, hi := minMax([]int{3, 1, 4, 1, 5, 9, 2, 6})\n\tfmt.Printf("Min: %d, Max: %d\\n", lo, hi)\n}'),
        md("## 🌊 Variadic Functions"),
        code('package main\n\nimport "fmt"\n\n// Variadic: accepts any number of ints\nfunc sum(nums ...int) int {\n\ttotal := 0\n\tfor _, n := range nums {\n\t\ttotal += n\n\t}\n\treturn total\n}\n\nfunc main() {\n\tfmt.Println(sum(1, 2, 3))          // 6\n\tfmt.Println(sum(1, 2, 3, 4, 5))    // 15\n\n\t// Pass a slice to a variadic function with ...\n\tnums := []int{10, 20, 30, 40}\n\tfmt.Println(sum(nums...))\n\n\t// fmt.Println is variadic!\n\tfmt.Println("a", "b", "c", 1, 2, 3)\n}'),
        md("## 🎯 Functions as Values & Closures"),
        code('package main\n\nimport "fmt"\n\nfunc apply(f func(int) int, x int) int {\n\treturn f(x)\n}\n\n// Returns a function (closure)\nfunc multiplier(factor int) func(int) int {\n\treturn func(x int) int {\n\t\treturn x * factor // captures factor from outer scope\n\t}\n}\n\nfunc main() {\n\t// Anonymous function assigned to variable\n\tsquare := func(x int) int { return x * x }\n\tfmt.Println(apply(square, 5)) // 25\n\n\t// Immediately Invoked Function Expression (IIFE)\n\tresult := func(a, b int) int { return a + b }(3, 4)\n\tfmt.Println(result) // 7\n\n\t// Closures\n\tdouble := multiplier(2)\n\ttriple := multiplier(3)\n\tfmt.Println(double(5))  // 10\n\tfmt.Println(triple(5))  // 15\n}'),
        md("## 🔒 Defer"),
        code('package main\n\nimport "fmt"\n\nfunc main() {\n\t// defer runs when the surrounding function returns\n\t// LIFO order (last in, first out)\n\tdefer fmt.Println("3: world")  // runs last\n\tdefer fmt.Println("2: cruel")  // runs second\n\tfmt.Println("1: hello")         // runs first\n\t// Output: 1: hello, 2: cruel, 3: world\n\n\t// Common use: cleanup resources\n\t// file, _ := os.Open("file.txt")\n\t// defer file.Close()  // guaranteed to run!\n\n\t// Defer with loop (caution!)\n\tfor i := 0; i < 3; i++ {\n\t\tdefer fmt.Println("deferred:", i)\n\t}\n\tfmt.Println("main done")\n\t// Prints: main done, deferred: 2, deferred: 1, deferred: 0\n}'),
        md("## 🏋️ Exercises"),
        code('// Exercise 1: Write a function fibonacci(n int) []int that returns\n// the first n Fibonacci numbers\n\n// YOUR CODE HERE'),
        code('// Exercise 2: Write a higher-order function filter(nums []int, pred func(int) bool) []int\n// that returns a new slice containing only elements where pred returns true\n\n// YOUR CODE HERE'),
        code('// Exercise 3: Write a function that uses defer to time how long it takes\n// to run another function (print start and end times)\n// Hint: use time.Now() and time.Since()\n\n// YOUR CODE HERE'),
        md("## 🎯 Key Takeaways\n\n1. Functions are **first-class values** in Go — assign, pass, return them\n2. **Multiple return values** are idiomatic Go — use `(T, error)` for error-prone ops\n3. **Named returns** improve readability and enable naked `return`\n4. **Variadic** functions: `...T` parameter, call with `slice...` to spread\n5. **Closures** capture variables from enclosing scope — powerful but watch for loop variable capture bugs\n6. **`defer`** schedules a function to run at end of the enclosing function — LIFO order\n7. Always use `defer f.Close()` right after opening resources\n\n---\n**Tomorrow:** Mini-project — Build a CLI Calculator! 🚀")
    ]))

    # Day 7 — Mini-project: Calculator
    save(os.path.join(base, "day-07-mini-project-calculator.ipynb"), nb([
        md("# 🐹 Day 7: Mini-Project — CLI Calculator\n\nThis mini-project consolidates Week 1 learnings:\n- Functions with multiple return values\n- `fmt` for I/O\n- `os` and `bufio` for user input\n- Error handling basics\n- Switch statements\n\n---"),
        md("## 🎯 Project Goal\n\nBuild a CLI calculator that:\n1. Takes two numbers and an operator from the user\n2. Performs +, -, *, / operations\n3. Handles division by zero gracefully\n4. Loops until the user quits"),
        code('package main\n\nimport (\n\t"bufio"\n\t"fmt"\n\t"os"\n\t"strconv"\n\t"strings"\n)\n\nfunc calculate(a float64, op string, b float64) (float64, error) {\n\tswitch op {\n\tcase "+":\n\t\treturn a + b, nil\n\tcase "-":\n\t\treturn a - b, nil\n\tcase "*":\n\t\treturn a * b, nil\n\tcase "/":\n\t\tif b == 0 {\n\t\t\treturn 0, fmt.Errorf("division by zero")\n\t\t}\n\t\treturn a / b, nil\n\tdefault:\n\t\treturn 0, fmt.Errorf("unknown operator: %q", op)\n\t}\n}\n\nfunc parseInput(input string) (float64, string, float64, error) {\n\tparts := strings.Fields(input)\n\tif len(parts) != 3 {\n\t\treturn 0, "", 0, fmt.Errorf("usage: <num> <op> <num>  e.g. 3.14 * 2")\n\t}\n\ta, err := strconv.ParseFloat(parts[0], 64)\n\tif err != nil {\n\t\treturn 0, "", 0, fmt.Errorf("invalid number: %s", parts[0])\n\t}\n\tb, err := strconv.ParseFloat(parts[2], 64)\n\tif err != nil {\n\t\treturn 0, "", 0, fmt.Errorf("invalid number: %s", parts[2])\n\t}\n\treturn a, parts[1], b, nil\n}\n\nfunc main() {\n\treader := bufio.NewReader(os.Stdin)\n\tfmt.Println("🐹 Go CLI Calculator")\n\tfmt.Println("Enter: <num> <op> <num>  |  Type \'quit\' to exit")\n\tfmt.Println(strings.Repeat("-", 40))\n\n\tfor {\n\t\tfmt.Print("> ")\n\t\tline, _ := reader.ReadString(\'\\n\')\n\t\tline = strings.TrimSpace(line)\n\n\t\tif line == "quit" || line == "q" || line == "exit" {\n\t\t\tfmt.Println("Goodbye! 👋")\n\t\t\tbreak\n\t\t}\n\t\tif line == "" {\n\t\t\tcontinue\n\t\t}\n\n\t\ta, op, b, err := parseInput(line)\n\t\tif err != nil {\n\t\t\tfmt.Println("Error:", err)\n\t\t\tcontinue\n\t\t}\n\n\t\tresult, err := calculate(a, op, b)\n\t\tif err != nil {\n\t\t\tfmt.Println("Error:", err)\n\t\t} else {\n\t\t\tfmt.Printf("  = %g\\n", result)\n\t\t}\n\t}\n}'),
        md("## 🧪 Testing the Calculator Logic\n\nLet's test the `calculate` and `parseInput` functions directly:"),
        code('package main\n\nimport "fmt"\n\nfunc calculate(a float64, op string, b float64) (float64, error) {\n\tswitch op {\n\tcase "+":\n\t\treturn a + b, nil\n\tcase "-":\n\t\treturn a - b, nil\n\tcase "*":\n\t\treturn a * b, nil\n\tcase "/":\n\t\tif b == 0 {\n\t\t\treturn 0, fmt.Errorf("division by zero")\n\t\t}\n\t\treturn a / b, nil\n\tdefault:\n\t\treturn 0, fmt.Errorf("unknown operator: %q", op)\n\t}\n}\n\nfunc main() {\n\ttests := []struct {\n\t\ta, b float64\n\t\top   string\n\t}{\n\t\t{10, 5, "+"},\n\t\t{10, 5, "-"},\n\t\t{10, 5, "*"},\n\t\t{10, 5, "/"},\n\t\t{10, 0, "/"},\n\t\t{10, 5, "%"},\n\t}\n\n\tfor _, t := range tests {\n\t\tresult, err := calculate(t.a, t.op, t.b)\n\t\tif err != nil {\n\t\t\tfmt.Printf("  %g %s %g = ERROR: %v\\n", t.a, t.op, t.b, err)\n\t\t} else {\n\t\t\tfmt.Printf("  %g %s %g = %g\\n", t.a, t.op, t.b, result)\n\t\t}\n\t}\n}'),
        md("## 🚀 Stretch Goals\n\nIf you finish early, try:\n1. Add `%` (modulo), `^` (power using `math.Pow`), `sqrt`\n2. Support parentheses: `(3 + 4) * 2`\n3. Keep a history of calculations\n4. Add `=` to repeat the last calculation with a new operator"),
        md("## 🎯 Week 1 Checkpoint\n\n- [ ] Can write, compile, and run Go programs\n- [ ] Comfortable with variables, types, and zero values\n- [ ] Understand slice basics (create, append, range)\n- [ ] Can write functions with multiple return values\n- [ ] Know how to use `fmt` for I/O\n- [ ] Understand `defer` for cleanup\n\n---\n**Next Week:** Control flow, maps, structs, and methods!")
    ]))

month01_week01()

# ─────────────────────────────────────────────────────────────────────────────
def month01_week02():
    base = os.path.join(BASE, "month-01-foundations", "week-02")

    save(os.path.join(base, "day-01-control-flow.ipynb"), nb([
        md("# 🐹 Day 8: Control Flow — if, else, switch\n\nToday we cover:\n- `if` / `else if` / `else`\n- `if` with init statement\n- `switch` (no fall-through by default!)\n- Type switch\n\n---"),
        md("## 🔀 if / else"),
        code('package main\n\nimport (\n\t"fmt"\n\t"strconv"\n)\n\nfunc classify(n int) string {\n\tif n < 0 {\n\t\treturn "negative"\n\t} else if n == 0 {\n\t\treturn "zero"\n\t} else if n < 10 {\n\t\treturn "small"\n\t} else {\n\t\treturn "large"\n\t}\n}\n\nfunc main() {\n\tfor _, n := range []int{-5, 0, 7, 100} {\n\t\tfmt.Printf("%d is %s\\n", n, classify(n))\n\t}\n\n\t// if with init statement — very Go-idiomatic!\n\t// The variable (err) is scoped to the if block\n\tif n, err := strconv.Atoi("42"); err == nil {\n\t\tfmt.Printf("Parsed: %d\\n", n)\n\t} else {\n\t\tfmt.Println("Parse error:", err)\n\t}\n\t// n and err are NOT accessible here\n}'),
        md("## 🔀 switch"),
        code('package main\n\nimport "fmt"\n\nfunc dayType(day string) string {\n\tswitch day {\n\tcase "Saturday", "Sunday":\n\t\treturn "weekend"\n\tcase "Monday", "Tuesday", "Wednesday", "Thursday", "Friday":\n\t\treturn "weekday"\n\tdefault:\n\t\treturn "unknown"\n\t}\n}\n\nfunc grade(score int) string {\n\tswitch {\n\tcase score >= 90:\n\t\treturn "A"\n\tcase score >= 80:\n\t\treturn "B"\n\tcase score >= 70:\n\t\treturn "C"\n\tcase score >= 60:\n\t\treturn "D"\n\tdefault:\n\t\treturn "F"\n\t}\n}\n\nfunc main() {\n\tfmt.Println(dayType("Monday"))\n\tfmt.Println(dayType("Saturday"))\n\n\tfor _, s := range []int{95, 82, 71, 63, 45} {\n\t\tfmt.Printf("%d → %s\\n", s, grade(s))\n\t}\n}'),
        md("## 🏋️ Exercises"),
        code('// Exercise 1: FizzBuzz — print 1 to 50:\n// multiples of 3 → "Fizz", multiples of 5 → "Buzz", both → "FizzBuzz"\n\n// YOUR CODE HERE'),
        code('// Exercise 2: Write a function season(month int) string that returns\n// "Spring", "Summer", "Fall", or "Winter" based on month (1-12)\n\n// YOUR CODE HERE'),
        md("## 🎯 Key Takeaways\n\n1. No parentheses around conditions in `if`/`switch`\n2. `if init; condition` — init var is scoped to the if block\n3. `switch` cases don't fall through by default (no need for `break`!)\n4. `switch` without expression = clean if-else chain\n5. Use `fallthrough` keyword to explicitly fall through (rarely needed)\n\n---\n**Tomorrow:** Loops in Go (there's only `for`!) 🚀")
    ]))

    save(os.path.join(base, "day-02-loops.ipynb"), nb([
        md("# 🐹 Day 9: Loops — Go's Versatile `for`\n\nGo has **only one loop construct**: `for`. But it covers all use cases!\n\n---"),
        code('package main\n\nimport "fmt"\n\nfunc main() {\n\t// C-style for\n\tfor i := 0; i < 5; i++ {\n\t\tfmt.Print(i, " ")\n\t}\n\tfmt.Println()\n\n\t// While-style (just a condition)\n\tn := 1\n\tfor n < 100 {\n\t\tn *= 2\n\t}\n\tfmt.Println("First power of 2 >= 100:", n)\n\n\t// Infinite loop (break to exit)\n\tcount := 0\n\tfor {\n\t\tcount++\n\t\tif count >= 5 {\n\t\t\tbreak\n\t\t}\n\t}\n\n\t// range over slice\n\tfruits := []string{"apple", "banana", "cherry"}\n\tfor i, fruit := range fruits {\n\t\tfmt.Printf("%d: %s\\n", i, fruit)\n\t}\n\n\t// range over string (iterates runes!)\n\tfor i, r := range "Hello, 🐹" {\n\t\tfmt.Printf("[%d] %c\\n", i, r)\n\t}\n\n\t// range over map\n\tm := map[string]int{"a": 1, "b": 2, "c": 3}\n\tfor k, v := range m {\n\t\tfmt.Printf("%s=%d\\n", k, v)\n\t}\n}'),
        code('package main\n\nimport "fmt"\n\nfunc main() {\n\t// continue — skip to next iteration\n\tfor i := 0; i < 10; i++ {\n\t\tif i%2 == 0 {\n\t\t\tcontinue // skip even numbers\n\t\t}\n\t\tfmt.Print(i, " ")\n\t}\n\tfmt.Println()\n\n\t// Labeled break — break out of outer loop\nouter:\n\tfor i := 0; i < 3; i++ {\n\t\tfor j := 0; j < 3; j++ {\n\t\t\tif i == 1 && j == 1 {\n\t\t\t\tbreak outer\n\t\t\t}\n\t\t\tfmt.Printf("(%d,%d) ", i, j)\n\t\t}\n\t}\n\tfmt.Println()\n}'),
        md("## 🏋️ Exercises"),
        code('// Exercise 1: Print a multiplication table (1x1 to 10x10) using nested for loops\n\n// YOUR CODE HERE'),
        code('// Exercise 2: Write a function that checks if a number is prime using a for loop\n\n// YOUR CODE HERE'),
        md("## 🎯 Key Takeaways\n\n1. Go has **only `for`** — it covers C-style, while-style, and infinite loops\n2. `range` iterates over slices (index, value), maps (key, value), strings (byte-index, rune), channels\n3. Use `_` to ignore index or value: `for _, v := range slice`\n4. `break` and `continue` work as expected; labels enable breaking outer loops\n\n---")
    ]))

    save(os.path.join(base, "day-03-maps.ipynb"), nb([
        md("# 🐹 Day 10: Maps\n\nGo's built-in hash map type.\n\n---"),
        code('package main\n\nimport "fmt"\n\nfunc main() {\n\t// Create a map\n\tm := map[string]int{\n\t\t"alice": 90,\n\t\t"bob":   85,\n\t\t"carol": 92,\n\t}\n\n\t// Also: make\n\tm2 := make(map[string]int)\n\n\t// Set values\n\tm2["x"] = 1\n\tm2["y"] = 2\n\n\t// Read (ok idiom — always check!)\n\tscore, ok := m["alice"]\n\tfmt.Println(score, ok) // 90 true\n\n\tscore2, ok2 := m["dave"]\n\tfmt.Println(score2, ok2) // 0 false (zero value!)\n\n\t// Delete\n\tdelete(m, "bob")\n\n\t// Check existence\n\tif _, exists := m["bob"]; !exists {\n\t\tfmt.Println("bob not found")\n\t}\n\n\t// Iterate (order is random!)\n\tfor k, v := range m {\n\t\tfmt.Printf("%s: %d\\n", k, v)\n\t}\n\n\tfmt.Println("Size:", len(m))\n}'),
        code('package main\n\nimport (\n\t"fmt"\n\t"sort"\n\t"strings"\n)\n\nfunc wordFreq(text string) map[string]int {\n\tfreq := make(map[string]int)\n\tfor _, word := range strings.Fields(strings.ToLower(text)) {\n\t\tfreq[word]++\n\t}\n\treturn freq\n}\n\nfunc main() {\n\ttext := "to be or not to be that is the question to be"\n\tfreq := wordFreq(text)\n\n\t// Print in sorted order\n\tkeys := make([]string, 0, len(freq))\n\tfor k := range freq {\n\t\tkeys = append(keys, k)\n\t}\n\tsort.Strings(keys)\n\n\tfor _, k := range keys {\n\t\tfmt.Printf("%-12s: %d\\n", k, freq[k])\n\t}\n}'),
        md("## 🏋️ Exercises"),
        code('// Exercise 1: Build a phone book using a map[string]string\n// with operations: Add, Lookup, Delete, List\n\n// YOUR CODE HERE'),
        code('// Exercise 2: Write a function that groups words by their first letter\n// Input: []string{"apple","banana","avocado","cherry","blueberry"}\n// Output: map[string][]string{"a":["apple","avocado"],"b":["banana","blueberry"],...}\n\n// YOUR CODE HERE'),
        md("## 🎯 Key Takeaways\n\n1. Maps are **reference types** — declared with `make` or literal syntax\n2. Always use the **ok idiom** `v, ok := m[k]` — missing keys return zero value, not panic\n3. `delete(m, k)` removes a key (no error if key doesn't exist)\n4. Map iteration order is **random** — sort keys for deterministic output\n5. Maps are **not safe for concurrent access** — use `sync.RWMutex` or `sync.Map`\n\n---")
    ]))

    save(os.path.join(base, "day-04-structs.ipynb"), nb([
        md("# 🐹 Day 11: Structs\n\nGo's way to define custom data types.\n\n---"),
        code('package main\n\nimport "fmt"\n\n// Define a struct\ntype Person struct {\n\tName    string\n\tAge     int\n\tEmail   string\n\tIsAdmin bool\n}\n\nfunc main() {\n\t// Initialize with field names (preferred)\n\talice := Person{\n\t\tName:  "Alice",\n\t\tAge:   30,\n\t\tEmail: "alice@example.com",\n\t}\n\n\t// Initialize positionally (fragile — avoid!)\n\t// bob := Person{"Bob", 25, "bob@example.com", false}\n\n\t// Zero value\n\tvar empty Person\n\tfmt.Println(empty) // { 0  false}\n\n\t// Access and modify fields\n\talice.Age = 31\n\talice.IsAdmin = true\n\n\tfmt.Println(alice.Name, alice.Age)\n\tfmt.Printf("%+v\\n", alice)   // {Name:Alice Age:31 ...}\n\tfmt.Printf("%#v\\n", alice)   // main.Person{Name:"Alice"...}\n\n\t// Pointer to struct (fields accessed same way — Go auto-dereferences)\n\tp := &alice\n\tp.Age = 32  // equivalent to (*p).Age = 32\n\tfmt.Println(alice.Age) // 32\n}'),
        code('package main\n\nimport "fmt"\n\n// Anonymous struct\nfunc main() {\n\tpoint := struct {\n\t\tX, Y int\n\t}{X: 10, Y: 20}\n\tfmt.Println(point)\n\n\t// Embedded structs (composition over inheritance)\n\ttype Address struct {\n\t\tStreet string\n\t\tCity   string\n\t\tCountry string\n\t}\n\n\ttype Employee struct {\n\t\tName    string\n\t\tAddress           // embedded (promoted fields)\n\t\tCompany string\n\t}\n\n\te := Employee{\n\t\tName: "Bob",\n\t\tAddress: Address{\n\t\t\tStreet:  "123 Go Lane",\n\t\t\tCity:    "Go City",\n\t\t\tCountry: "Goland",\n\t\t},\n\t\tCompany: "GoTech",\n\t}\n\n\t// Promoted fields — access directly!\n\tfmt.Println(e.City)    // Go City (promoted from Address)\n\tfmt.Println(e.Country) // Goland\n\tfmt.Println(e.Address.Street) // explicit access\n}'),
        md("## 🏋️ Exercises"),
        code('// Exercise 1: Create a Rectangle struct with Width and Height fields.\n// Write methods: Area() float64, Perimeter() float64, IsSquare() bool\n\n// YOUR CODE HERE'),
        code('// Exercise 2: Create a Student struct with Name, Grades []float64 fields.\n// Write a method Average() float64 and LetterGrade() string\n\n// YOUR CODE HERE'),
        md("## 🎯 Key Takeaways\n\n1. Structs group related data; no classes in Go — structs + methods instead\n2. Always use field names in struct literals for clarity and safety\n3. **Embedding** provides composition — promoted fields/methods\n4. Pointer to struct: `p := &s` — Go auto-dereferences field access\n5. Anonymous structs are great for one-off data structures in tests\n\n---")
    ]))

    save(os.path.join(base, "day-05-methods.ipynb"), nb([
        md("# 🐹 Day 12: Methods\n\nMethods are functions with a **receiver** — Go's way to define behavior on types.\n\n---"),
        code('package main\n\nimport (\n\t"fmt"\n\t"math"\n)\n\ntype Circle struct {\n\tRadius float64\n}\n\ntype Rectangle struct {\n\tWidth, Height float64\n}\n\n// Value receiver — works on a copy\nfunc (c Circle) Area() float64 {\n\treturn math.Pi * c.Radius * c.Radius\n}\n\nfunc (c Circle) Perimeter() float64 {\n\treturn 2 * math.Pi * c.Radius\n}\n\n// Pointer receiver — can modify the original, more efficient for large structs\nfunc (c *Circle) Scale(factor float64) {\n\tc.Radius *= factor\n}\n\nfunc (r Rectangle) Area() float64 {\n\treturn r.Width * r.Height\n}\n\nfunc (r Rectangle) String() string {\n\treturn fmt.Sprintf("Rectangle(%.1fx%.1f)", r.Width, r.Height)\n}\n\nfunc main() {\n\tc := Circle{Radius: 5}\n\tfmt.Printf("Area: %.2f\\n", c.Area())\n\tfmt.Printf("Perimeter: %.2f\\n", c.Perimeter())\n\n\tc.Scale(2) // doubles the radius\n\tfmt.Printf("After scale — Radius: %.1f\\n", c.Radius)\n\n\tr := Rectangle{Width: 4, Height: 6}\n\tfmt.Printf("Area: %.1f\\n", r.Area())\n\tfmt.Println(r) // uses String() method\n}'),
        md("## 📌 Value vs Pointer Receivers\n\nRule of thumb:\n- **Pointer receiver** if the method modifies the receiver\n- **Pointer receiver** if the struct is large (avoids copy)\n- **Value receiver** for small, immutable reads\n- Be **consistent** — if any method uses pointer, use pointer for all"),
        md("## 🏋️ Exercises"),
        code('// Exercise 1: Create a BankAccount struct with Balance float64 and Owner string.\n// Methods: Deposit(amount float64), Withdraw(amount float64) error, String() string\n\n// YOUR CODE HERE'),
        code('// Exercise 2: Create a Temperature type (float64) with methods:\n// ToCelsius() Temperature, ToFahrenheit() Temperature, ToKelvin() Temperature\n// Hint: type Temperature float64\n\n// YOUR CODE HERE'),
        md("## 🎯 Key Takeaways\n\n1. Methods are functions with a receiver: `func (r ReceiverType) MethodName(...)`\n2. **Pointer receiver** `*T` = can modify, efficient for large structs\n3. **Value receiver** `T` = works on a copy, safe for small/immutable types\n4. Be consistent — mix value/pointer receivers on same type causes bugs\n5. Methods can be defined on **any named type** (not just structs!)\n6. Go auto-takes/dereferences address when calling methods: `v.PointerMethod()` works even if v isn't a pointer\n\n---")
    ]))

    save(os.path.join(base, "day-06-pointers.ipynb"), nb([
        md("# 🐹 Day 13: Pointers\n\nPointers in Go are safe — no pointer arithmetic!\n\n---"),
        code('package main\n\nimport "fmt"\n\nfunc main() {\n\tx := 42\n\tp := &x         // & gets the address\n\tfmt.Println(p)  // 0xc000...\n\tfmt.Println(*p) // 42 — * dereferences\n\n\t*p = 100        // modify via pointer\n\tfmt.Println(x)  // 100!\n\n\t// new() allocates zeroed memory and returns a pointer\n\tq := new(int)\n\t*q = 200\n\tfmt.Println(*q)\n\n\t// Nil pointer\n\tvar np *int\n\tfmt.Println(np) // <nil>\n\t// *np = 5      // PANIC: nil pointer dereference!\n}\n\nfunc increment(n *int) {\n\t*n++\n}\n\nfunc main2() {\n\tn := 10\n\tincrement(&n)\n\tfmt.Println(n) // 11\n}'),
        code('package main\n\nimport "fmt"\n\ntype Node struct {\n\tValue int\n\tNext  *Node\n}\n\nfunc main() {\n\t// Build a linked list\n\thead := &Node{Value: 1}\n\thead.Next = &Node{Value: 2}\n\thead.Next.Next = &Node{Value: 3}\n\n\t// Traverse\n\tfor cur := head; cur != nil; cur = cur.Next {\n\t\tfmt.Print(cur.Value, " ")\n\t}\n\tfmt.Println()\n}'),
        md("## 🏋️ Exercises"),
        code('// Exercise 1: Write a swap function using pointers: swap(a, b *int)\n// Demonstrate it works by swapping two variables\n\n// YOUR CODE HERE'),
        md("## 🎯 Key Takeaways\n\n1. `&x` gets the address; `*p` dereferences\n2. Go has **no pointer arithmetic** — safe by design\n3. Pass pointers to functions to modify the original value\n4. `new(T)` allocates a zeroed T and returns `*T`\n5. Always check for nil before dereferencing\n\n---")
    ]))

    save(os.path.join(base, "day-07-mini-project-contact-book.ipynb"), nb([
        md("# 🐹 Day 14: Mini-Project — Contact Book\n\nA contact book using maps and structs.\n\n---"),
        code('package main\n\nimport (\n\t"bufio"\n\t"fmt"\n\t"os"\n\t"strings"\n)\n\ntype Contact struct {\n\tName  string\n\tPhone string\n\tEmail string\n}\n\ntype ContactBook struct {\n\tcontacts map[string]Contact\n}\n\nfunc NewContactBook() *ContactBook {\n\treturn &ContactBook{contacts: make(map[string]Contact)}\n}\n\nfunc (cb *ContactBook) Add(c Contact) {\n\tcb.contacts[strings.ToLower(c.Name)] = c\n\tfmt.Printf("Added: %s\\n", c.Name)\n}\n\nfunc (cb *ContactBook) Find(name string) (Contact, bool) {\n\tc, ok := cb.contacts[strings.ToLower(name)]\n\treturn c, ok\n}\n\nfunc (cb *ContactBook) Delete(name string) bool {\n\tkey := strings.ToLower(name)\n\tif _, ok := cb.contacts[key]; ok {\n\t\tdelete(cb.contacts, key)\n\t\treturn true\n\t}\n\treturn false\n}\n\nfunc (cb *ContactBook) List() {\n\tif len(cb.contacts) == 0 {\n\t\tfmt.Println("No contacts.")\n\t\treturn\n\t}\n\tfor _, c := range cb.contacts {\n\t\tfmt.Printf("  %-20s %s <%s>\\n", c.Name, c.Phone, c.Email)\n\t}\n}\n\nfunc main() {\n\tbook := NewContactBook()\n\treader := bufio.NewReader(os.Stdin)\n\n\t// Pre-load some contacts\n\tbook.Add(Contact{"Alice Smith", "+1-555-0100", "alice@example.com"})\n\tbook.Add(Contact{"Bob Jones", "+1-555-0101", "bob@example.com"})\n\n\tfmt.Println("📒 Contact Book")\n\tfmt.Println("Commands: add, find, delete, list, quit")\n\n\tfor {\n\t\tfmt.Print("> ")\n\t\tline, _ := reader.ReadString(\'\\n\')\n\t\tparts := strings.Fields(strings.TrimSpace(line))\n\t\tif len(parts) == 0 {\n\t\t\tcontinue\n\t\t}\n\n\t\tswitch parts[0] {\n\t\tcase "list":\n\t\t\tbook.List()\n\t\tcase "find":\n\t\t\tif len(parts) < 2 {\n\t\t\t\tfmt.Println("Usage: find <name>")\n\t\t\t\tcontinue\n\t\t\t}\n\t\t\tif c, ok := book.Find(parts[1]); ok {\n\t\t\t\tfmt.Printf("Found: %s | %s | %s\\n", c.Name, c.Phone, c.Email)\n\t\t\t} else {\n\t\t\t\tfmt.Printf("Not found: %s\\n", parts[1])\n\t\t\t}\n\t\tcase "delete":\n\t\t\tif len(parts) < 2 {\n\t\t\t\tfmt.Println("Usage: delete <name>")\n\t\t\t\tcontinue\n\t\t\t}\n\t\t\tif book.Delete(parts[1]) {\n\t\t\t\tfmt.Printf("Deleted: %s\\n", parts[1])\n\t\t\t} else {\n\t\t\t\tfmt.Printf("Not found: %s\\n", parts[1])\n\t\t\t}\n\t\tcase "quit", "q":\n\t\t\tfmt.Println("Bye! 👋")\n\t\t\treturn\n\t\tdefault:\n\t\t\tfmt.Println("Unknown command. Try: list, find, delete, quit")\n\t\t}\n\t}\n}'),
        md("## 🎯 Week 2 Checkpoint\n\n- [ ] Comfortable with if/else and switch\n- [ ] Can use for loops and range\n- [ ] Understand maps: create, CRUD, ok idiom\n- [ ] Can define structs and methods\n- [ ] Understand value vs pointer receivers\n- [ ] Know when to use pointers\n\n---\n**Next Week:** Interfaces, goroutines, and channels!")
    ]))

month01_week02()

# ─────────────────────────────────────────────────────────────────────────────
def month01_week03():
    base = os.path.join(BASE, "month-01-foundations", "week-03")

    save(os.path.join(base, "day-01-interfaces.ipynb"), nb([
        md("# 🐹 Day 15: Interfaces\n\nGo interfaces: implicit, structural, powerful.\n\n---"),
        md("## 🧩 What is an Interface?\n\nAn interface is a **set of method signatures**. Any type that implements all the methods satisfies the interface — **implicitly** (no `implements` keyword!)"),
        code('package main\n\nimport (\n\t"fmt"\n\t"math"\n)\n\n// Define interface\ntype Shape interface {\n\tArea() float64\n\tPerimeter() float64\n}\n\n// Circle implements Shape\ntype Circle struct{ Radius float64 }\n\nfunc (c Circle) Area() float64      { return math.Pi * c.Radius * c.Radius }\nfunc (c Circle) Perimeter() float64 { return 2 * math.Pi * c.Radius }\n\n// Rectangle implements Shape\ntype Rectangle struct{ Width, Height float64 }\n\nfunc (r Rectangle) Area() float64      { return r.Width * r.Height }\nfunc (r Rectangle) Perimeter() float64 { return 2 * (r.Width + r.Height) }\n\n// Polymorphism!\nfunc printShapeInfo(s Shape) {\n\tfmt.Printf("  Area: %.2f, Perimeter: %.2f\\n", s.Area(), s.Perimeter())\n}\n\nfunc totalArea(shapes []Shape) float64 {\n\ttotal := 0.0\n\tfor _, s := range shapes {\n\t\ttotal += s.Area()\n\t}\n\treturn total\n}\n\nfunc main() {\n\tshapes := []Shape{\n\t\tCircle{Radius: 5},\n\t\tRectangle{Width: 3, Height: 4},\n\t\tCircle{Radius: 2},\n\t}\n\n\tfor _, s := range shapes {\n\t\tfmt.Printf("%T:\\n", s)\n\t\tprintShapeInfo(s)\n\t}\n\n\tfmt.Printf("Total area: %.2f\\n", totalArea(shapes))\n}'),
        md("## 🔑 The Stringer Interface\n\nImplement `fmt.Stringer` to control how your type is printed:"),
        code('package main\n\nimport "fmt"\n\ntype Direction int\n\nconst (\n\tNorth Direction = iota\n\tEast\n\tSouth\n\tWest\n)\n\nfunc (d Direction) String() string {\n\treturn [...]string{"North", "East", "South", "West"}[d]\n}\n\ntype Point struct{ X, Y int }\n\nfunc (p Point) String() string {\n\treturn fmt.Sprintf("(%d, %d)", p.X, p.Y)\n}\n\nfunc main() {\n\td := North\n\tfmt.Println(d) // "North" (uses String() method)\n\tfmt.Println(East, South, West)\n\n\tp := Point{3, 4}\n\tfmt.Println(p) // "(3, 4)"\n\tfmt.Printf("Point: %v\\n", p)\n}'),
        md("## 🏋️ Exercises"),
        code('// Exercise 1: Define an Animal interface with methods:\n// Sound() string and Move() string\n// Implement it for Dog, Cat, and Fish\n// Write a function describe(a Animal) that prints all info\n\n// YOUR CODE HERE'),
        code('// Exercise 2: Implement the sort.Interface for a custom type:\n// type ByLength []string with Len(), Less(i, j int) bool, Swap(i, j int)\n// Then sort a slice of strings by length\n\n// YOUR CODE HERE'),
        md("## 🎯 Key Takeaways\n\n1. Interfaces are **implicitly satisfied** — no `implements` keyword\n2. If a type has all the methods, it satisfies the interface\n3. The **empty interface** `interface{}` (or `any`) accepts any value\n4. `fmt.Stringer` (`String() string`) controls `fmt.Println` output\n5. `io.Reader` and `io.Writer` are Go's most important interfaces\n6. Design for interfaces — accept interfaces, return concrete types\n\n---")
    ]))

    save(os.path.join(base, "day-02-type-assertions.ipynb"), nb([
        md("# 🐹 Day 16: Type Assertions & Type Switches\n\n---"),
        code('package main\n\nimport "fmt"\n\nfunc printType(i interface{}) {\n\t// Type assertion\n\tif s, ok := i.(string); ok {\n\t\tfmt.Printf("String of length %d: %q\\n", len(s), s)\n\t\treturn\n\t}\n\n\t// Type switch — elegant!\n\tswitch v := i.(type) {\n\tcase int:\n\t\tfmt.Printf("int: %d\\n", v)\n\tcase float64:\n\t\tfmt.Printf("float64: %.2f\\n", v)\n\tcase string:\n\t\tfmt.Printf("string: %q\\n", v)\n\tcase bool:\n\t\tfmt.Printf("bool: %v\\n", v)\n\tcase []int:\n\t\tfmt.Printf("[]int of len %d: %v\\n", len(v), v)\n\tcase nil:\n\t\tfmt.Println("nil")\n\tdefault:\n\t\tfmt.Printf("unknown type: %T = %v\\n", v, v)\n\t}\n}\n\nfunc main() {\n\tvalues := []interface{}{42, 3.14, "hello", true, nil, []int{1, 2, 3}}\n\tfor _, v := range values {\n\t\tprintType(v)\n\t}\n}'),
        md("## 🏋️ Exercise"),
        code('// Write a function sum(values []any) float64 that adds up all\n// int and float64 values in the slice, ignoring other types\n\n// YOUR CODE HERE'),
        md("## 🎯 Key Takeaways\n\n1. **Type assertion**: `v, ok := i.(ConcreteType)` — always use the two-value form\n2. **Type switch**: `switch v := i.(type)` — elegant multi-type handling\n3. Panics on failed single-value assertion: `v := i.(int)` — dangerous!\n4. `any` is an alias for `interface{}` (Go 1.18+)\n\n---")
    ]))

    save(os.path.join(base, "day-03-goroutines.ipynb"), nb([
        md("# 🐹 Day 17: Goroutines — Concurrent by Default\n\nGoroutines are Go's lightweight threads — the heart of Go's concurrency model.\n\n---"),
        md("## ⚡ What is a Goroutine?\n\nA goroutine is a **lightweight thread** managed by the Go runtime:\n- Starts with ~2KB stack (grows as needed)\n- Multiplexed across OS threads by the scheduler\n- You can run **millions** of goroutines concurrently\n- Created with the `go` keyword"),
        code('package main\n\nimport (\n\t"fmt"\n\t"time"\n)\n\nfunc sayHello(name string) {\n\tfor i := 0; i < 3; i++ {\n\t\tfmt.Printf("Hello from %s! (%d)\\n", name, i)\n\t\ttime.Sleep(100 * time.Millisecond)\n\t}\n}\n\nfunc main() {\n\t// Start goroutines with go keyword\n\tgo sayHello("Goroutine 1")\n\tgo sayHello("Goroutine 2")\n\n\t// Main goroutine must wait — otherwise program exits!\n\t// (We\'ll use sync.WaitGroup properly next week)\n\ttime.Sleep(500 * time.Millisecond)\n\tfmt.Println("Main done!")\n\t// Notice: output is interleaved! Goroutines run concurrently.\n}'),
        md("## 📨 Channels — Goroutine Communication\n\nChannels provide safe communication between goroutines: **don't share memory, communicate instead**."),
        code('package main\n\nimport "fmt"\n\nfunc sum(nums []int, ch chan int) {\n\ttotal := 0\n\tfor _, n := range nums {\n\t\ttotal += n\n\t}\n\tch <- total // send result to channel\n}\n\nfunc main() {\n\tnums := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}\n\n\tch := make(chan int) // unbuffered channel\n\n\t// Split work across two goroutines\n\tgo sum(nums[:5], ch)\n\tgo sum(nums[5:], ch)\n\n\t// Receive two results\n\ta, b := <-ch, <-ch\n\tfmt.Println("Sum:", a+b) // 55\n}'),
        md("## 🏋️ Exercises"),
        code('// Exercise 1: Write a goroutine that generates the first 10 Fibonacci numbers\n// and sends each one to a channel. The main goroutine receives and prints them.\n\n// YOUR CODE HERE'),
        md("## 🎯 Key Takeaways\n\n1. `go f()` starts f in a new goroutine — non-blocking!\n2. Main goroutine must not exit before others complete\n3. Channels (`make(chan T)`) safely pass data between goroutines\n4. `ch <- value` sends; `value := <-ch` receives (both block until ready)\n5. Goroutines are **not OS threads** — they're cheap and numerous\n\n---")
    ]))

    save(os.path.join(base, "day-04-channels.ipynb"), nb([
        md("# 🐹 Day 18: Channels Deep Dive\n\n---"),
        code('package main\n\nimport "fmt"\n\nfunc main() {\n\t// Buffered channel — send doesn\'t block until full\n\tch := make(chan string, 3)\n\tch <- "first"\n\tch <- "second"\n\tch <- "third"\n\t// ch <- "fourth" // would block!\n\n\tfmt.Println(<-ch) // first\n\tfmt.Println(<-ch) // second\n\tfmt.Println(<-ch) // third\n\n\t// Range over channel (must close!)\n\tgen := make(chan int, 5)\n\tfor i := 0; i < 5; i++ {\n\t\tgen <- i * i\n\t}\n\tclose(gen)\n\n\tfor v := range gen {\n\t\tfmt.Print(v, " ")\n\t}\n\tfmt.Println()\n\n\t// Check if channel is closed\n\tv, ok := <-gen\n\tfmt.Println(v, ok) // 0 false — channel closed\n}'),
        code('package main\n\nimport (\n\t"fmt"\n\t"time"\n)\n\nfunc main() {\n\tch1 := make(chan string)\n\tch2 := make(chan string)\n\n\tgo func() {\n\t\ttime.Sleep(200 * time.Millisecond)\n\t\tch1 <- "from ch1"\n\t}()\n\n\tgo func() {\n\t\ttime.Sleep(100 * time.Millisecond)\n\t\tch2 <- "from ch2"\n\t}()\n\n\t// select — wait on multiple channels\n\tfor i := 0; i < 2; i++ {\n\t\tselect {\n\t\tcase msg1 := <-ch1:\n\t\t\tfmt.Println("Received:", msg1)\n\t\tcase msg2 := <-ch2:\n\t\t\tfmt.Println("Received:", msg2)\n\t\t}\n\t}\n}'),
        md("## 🏋️ Exercise"),
        code('// Exercise: Implement a timeout pattern using select and time.After:\n// Try to receive from a channel, but give up after 100ms\n\n// YOUR CODE HERE'),
        md("## 🎯 Key Takeaways\n\n1. Buffered channels have capacity — send blocks only when full\n2. `close(ch)` signals no more values; use `v, ok := <-ch` to detect\n3. `range ch` receives until channel is closed\n4. `select` picks the first ready channel (random if multiple ready)\n5. `select` with `default` = non-blocking check\n6. `time.After(d)` returns a channel that receives after duration d\n\n---")
    ]))

    save(os.path.join(base, "day-05-defer-panic-recover.ipynb"), nb([
        md("# 🐹 Day 19: Defer, Panic, and Recover\n\n---"),
        code('package main\n\nimport "fmt"\n\nfunc safeDiv(a, b int) (result int, err error) {\n\t// recover catches panics!\n\tdefer func() {\n\t\tif r := recover(); r != nil {\n\t\t\terr = fmt.Errorf("recovered from panic: %v", r)\n\t\t}\n\t}()\n\n\t// This would panic if b == 0\n\treturn a / b, nil\n}\n\nfunc mustPositive(n int) int {\n\tif n <= 0 {\n\t\tpanic(fmt.Sprintf("expected positive number, got %d", n))\n\t}\n\treturn n\n}\n\nfunc main() {\n\t// Normal case\n\tres, err := safeDiv(10, 2)\n\tfmt.Printf("10/2 = %d, err = %v\\n", res, err)\n\n\t// Panic case\n\tres2, err2 := safeDiv(10, 0)\n\tfmt.Printf("10/0 = %d, err = %v\\n", res2, err2)\n\n\t// panic vs error — use panic only for truly exceptional cases\n\tfmt.Println(mustPositive(5))\n\t// mustPositive(-1) would panic\n}'),
        md("## 🎯 Key Takeaways\n\n1. **panic** stops normal execution; **recover** catches it (in defer only)\n2. Use `panic` only for truly exceptional situations (programmer errors, impossible states)\n3. Use `error` return values for expected failures\n4. `defer` + `recover` = safe cleanup even when things go wrong\n5. Stack unwinds through all deferred functions on panic\n\n---")
    ]))

    save(os.path.join(base, "day-06-error-handling.ipynb"), nb([
        md("# 🐹 Day 20: Error Handling in Go\n\nGo's explicit error handling — no exceptions!\n\n---"),
        code('package main\n\nimport (\n\t"errors"\n\t"fmt"\n)\n\n// Custom error type\ntype ValidationError struct {\n\tField   string\n\tMessage string\n}\n\nfunc (e *ValidationError) Error() string {\n\treturn fmt.Sprintf("validation error on %s: %s", e.Field, e.Message)\n}\n\nfunc validateAge(age int) error {\n\tif age < 0 {\n\t\treturn &ValidationError{Field: "age", Message: "must be non-negative"}\n\t}\n\tif age > 150 {\n\t\treturn &ValidationError{Field: "age", Message: "must be <= 150"}\n\t}\n\treturn nil\n}\n\n// Sentinel errors\nvar ErrNotFound = errors.New("not found")\nvar ErrUnauthorized = errors.New("unauthorized")\n\nfunc findUser(id int) (string, error) {\n\tusers := map[int]string{1: "Alice", 2: "Bob"}\n\tif name, ok := users[id]; ok {\n\t\treturn name, nil\n\t}\n\treturn "", fmt.Errorf("user %d: %w", id, ErrNotFound)\n}\n\nfunc main() {\n\tif err := validateAge(-5); err != nil {\n\t\tvar ve *ValidationError\n\t\tif errors.As(err, &ve) {\n\t\t\tfmt.Printf("Field: %s, Message: %s\\n", ve.Field, ve.Message)\n\t\t}\n\t}\n\n\tname, err := findUser(3)\n\tif errors.Is(err, ErrNotFound) {\n\t\tfmt.Println("User not found!")\n\t} else if err != nil {\n\t\tfmt.Println("Error:", err)\n\t} else {\n\t\tfmt.Println("Found:", name)\n\t}\n}'),
        md("## 🎯 Key Takeaways\n\n1. The `error` interface: `type error interface { Error() string }`\n2. `errors.New(\"msg\")` — simple error value\n3. `fmt.Errorf(\"...: %w\", err)` — wraps an error (Go 1.13+)\n4. `errors.Is(err, target)` — checks error chain\n5. `errors.As(err, &target)` — extracts specific error type\n6. Always handle errors — don't ignore them with `_`!\n\n---")
    ]))

    save(os.path.join(base, "day-07-mini-project-bank-account.ipynb"), nb([
        md("# 🐹 Day 21: Mini-Project — Bank Account\n\nA thread-safe bank account using structs, methods, and concurrency.\n\n---"),
        code('package main\n\nimport (\n\t"errors"\n\t"fmt"\n\t"sync"\n)\n\nvar ErrInsufficientFunds = errors.New("insufficient funds")\n\ntype BankAccount struct {\n\tmu      sync.Mutex\n\towner   string\n\tbalance float64\n\thistory []string\n}\n\nfunc NewBankAccount(owner string, initialBalance float64) (*BankAccount, error) {\n\tif initialBalance < 0 {\n\t\treturn nil, fmt.Errorf("initial balance cannot be negative")\n\t}\n\treturn &BankAccount{\n\t\towner:   owner,\n\t\tbalance: initialBalance,\n\t\thistory: []string{fmt.Sprintf("Account opened with $%.2f", initialBalance)},\n\t}, nil\n}\n\nfunc (a *BankAccount) Deposit(amount float64) error {\n\tif amount <= 0 {\n\t\treturn fmt.Errorf("deposit amount must be positive")\n\t}\n\ta.mu.Lock()\n\tdefer a.mu.Unlock()\n\ta.balance += amount\n\ta.history = append(a.history, fmt.Sprintf("Deposit: +$%.2f (balance: $%.2f)", amount, a.balance))\n\treturn nil\n}\n\nfunc (a *BankAccount) Withdraw(amount float64) error {\n\tif amount <= 0 {\n\t\treturn fmt.Errorf("withdrawal amount must be positive")\n\t}\n\ta.mu.Lock()\n\tdefer a.mu.Unlock()\n\tif amount > a.balance {\n\t\treturn fmt.Errorf("withdraw $%.2f: %w", amount, ErrInsufficientFunds)\n\t}\n\ta.balance -= amount\n\ta.history = append(a.history, fmt.Sprintf("Withdraw: -$%.2f (balance: $%.2f)", amount, a.balance))\n\treturn nil\n}\n\nfunc (a *BankAccount) Balance() float64 {\n\ta.mu.Lock()\n\tdefer a.mu.Unlock()\n\treturn a.balance\n}\n\nfunc (a *BankAccount) History() []string {\n\ta.mu.Lock()\n\tdefer a.mu.Unlock()\n\treturn append([]string{}, a.history...)\n}\n\nfunc main() {\n\taccount, err := NewBankAccount("Alice", 1000.00)\n\tif err != nil {\n\t\tfmt.Println("Error:", err)\n\t\treturn\n\t}\n\n\toperations := []struct {\n\t\top     string\n\t\tamount float64\n\t}{\n\t\t{"deposit", 500},\n\t\t{"withdraw", 200},\n\t\t{"withdraw", 1500},\n\t\t{"deposit", 100},\n\t}\n\n\tfor _, op := range operations {\n\t\tvar err error\n\t\tif op.op == "deposit" {\n\t\t\terr = account.Deposit(op.amount)\n\t\t} else {\n\t\t\terr = account.Withdraw(op.amount)\n\t\t}\n\t\tif err != nil {\n\t\t\tfmt.Printf("  ❌ %s $%.2f: %v\\n", op.op, op.amount, err)\n\t\t} else {\n\t\t\tfmt.Printf("  ✓ %s $%.2f\\n", op.op, op.amount)\n\t\t}\n\t}\n\n\tfmt.Printf("\\nFinal balance: $%.2f\\n", account.Balance())\n\tfmt.Println("\\nTransaction history:")\n\tfor _, h := range account.History() {\n\t\tfmt.Println(" ", h)\n\t}\n}'),
        md("## 🎯 Week 3 Checkpoint\n\n- [ ] Understand interfaces and implicit implementation\n- [ ] Can use type assertions and type switches\n- [ ] Know how to start goroutines and use channels\n- [ ] Understand defer, panic, and recover\n- [ ] Can define and use custom error types\n- [ ] Can build a concurrent-safe struct\n\n---\n**Next Week:** Packages, modules, and the standard library!")
    ]))

month01_week03()

# ─────────────────────────────────────────────────────────────────────────────
def month01_week04():
    base = os.path.join(BASE, "month-01-foundations", "week-04")

    save(os.path.join(base, "day-01-packages.ipynb"), nb([
        md("# 🐹 Day 22: Packages & Visibility\n\nOrganizing Go code into packages.\n\n---"),
        code('package main\n\nimport (\n\t"fmt"\n\t"math"\n\t"math/rand"\n\t"sort"\n\t"time"\n)\n\nfunc main() {\n\t// math package\n\tfmt.Println(math.Sqrt(144))    // 12\n\tfmt.Println(math.Abs(-42.5))   // 42.5\n\tfmt.Println(math.Floor(3.7))   // 3\n\tfmt.Println(math.Ceil(3.2))    // 4\n\tfmt.Println(math.Pow(2, 10))   // 1024\n\tfmt.Println(math.Log(math.E))  // 1 (natural log)\n\n\t// rand package (seed for reproducibility)\n\trng := rand.New(rand.NewSource(time.Now().UnixNano()))\n\tfmt.Println(rng.Intn(100))     // random 0-99\n\tfmt.Println(rng.Float64())     // random 0.0-1.0\n\n\t// sort package\n\tnums := []int{5, 2, 8, 1, 9, 3}\n\tsort.Ints(nums)\n\tfmt.Println(nums) // [1 2 3 5 8 9]\n\n\twords := []string{"banana", "apple", "cherry"}\n\tsort.Strings(words)\n\tfmt.Println(words)\n\n\t// Custom sort\n\tsort.Slice(nums, func(i, j int) bool {\n\t\treturn nums[i] > nums[j] // descending\n\t})\n\tfmt.Println(nums)\n}'),
        md("## 📦 Creating Your Own Package\n\n```\nmyapp/\n├── go.mod\n├── main.go\n└── mathutil/\n    ├── mathutil.go    # package mathutil\n    └── mathutil_test.go\n```\n\n**Exported** (public): starts with **uppercase** letter\n**Unexported** (private): starts with **lowercase** letter\n\n```go\n// mathutil/mathutil.go\npackage mathutil\n\n// Exported function\nfunc Abs(x int) int {\n    if x < 0 { return -x }\n    return x\n}\n\n// Unexported helper\nfunc sign(x int) int {\n    if x < 0 { return -1 }\n    return 1\n}\n```"),
        md("## 🏋️ Exercise"),
        code('// Exercise: Create a string utility package with functions:\n// IsPalindrome(s string) bool\n// Reverse(s string) string  \n// WordCount(s string) int\n// Show how you would use them from main\n\n// YOUR CODE HERE'),
        md("## 🎯 Key Takeaways\n\n1. Package names = directory names (by convention)\n2. **Uppercase** = exported (public); **lowercase** = unexported (private)\n3. Import path = module path + subdirectory\n4. One package per directory (but multiple files OK)\n5. `init()` function runs once on package import\n\n---")
    ]))

    save(os.path.join(base, "day-02-modules.ipynb"), nb([
        md("# 🐹 Day 23: Go Modules\n\nGo's dependency management system.\n\n---"),
        code('// This notebook shows module concepts — run these commands in your terminal\n// (not in the Jupyter notebook)\n\n// Create a new module:\n// $ mkdir myapp && cd myapp\n// $ go mod init github.com/yourname/myapp\n\n// Add a dependency:\n// $ go get github.com/fatih/color@latest\n\n// go.mod looks like:\npackage main\n\nimport "fmt"\n\nfunc main() {\n\t// go.mod format:\n\tgomod := `module github.com/yourname/myapp\n\ngo 1.22\n\nrequire (\n    github.com/fatih/color v1.16.0\n)`\n\tfmt.Println("go.mod example:")\n\tfmt.Println(gomod)\n\n\t// Key commands:\n\tcmds := []struct{ cmd, desc string }{\n\t\t{"go mod init <path>", "Initialize new module"},\n\t\t{"go get <pkg>@<ver>", "Add/update dependency"},\n\t\t{"go mod tidy", "Remove unused, add missing deps"},\n\t\t{"go mod vendor", "Copy deps to vendor/"},\n\t\t{"go list -m all", "List all dependencies"},\n\t\t{"go mod graph", "Show dependency graph"},\n\t}\n\n\tfor _, c := range cmds {\n\t\tfmt.Printf("  %-30s %s\\n", c.cmd, c.desc)\n\t}\n}'),
        md("## 🎯 Key Takeaways\n\n1. `go.mod` = module name + Go version + dependencies\n2. `go.sum` = cryptographic checksums (commit both to source control!)\n3. `go mod tidy` = keeps go.mod clean\n4. Versioning: `v1.2.3` — semver; `v0.x.x` APIs may break\n5. Replace directive allows local module substitution\n\n---")
    ]))

    save(os.path.join(base, "day-03-error-patterns.ipynb"), nb([
        md("# 🐹 Day 24: Error Handling Patterns\n\nIdiomatic Go error handling.\n\n---"),
        code('package main\n\nimport (\n\t"errors"\n\t"fmt"\n\t"strconv"\n)\n\n// Error wrapping chain\nfunc parseAndDouble(s string) (int, error) {\n\tn, err := strconv.Atoi(s)\n\tif err != nil {\n\t\treturn 0, fmt.Errorf("parseAndDouble: parsing %q: %w", s, err)\n\t}\n\treturn n * 2, nil\n}\n\nfunc processInput(inputs []string) ([]int, error) {\n\tresults := make([]int, 0, len(inputs))\n\tfor i, inp := range inputs {\n\t\tv, err := parseAndDouble(inp)\n\t\tif err != nil {\n\t\t\treturn nil, fmt.Errorf("processInput at index %d: %w", i, err)\n\t\t}\n\t\tresults = append(results, v)\n\t}\n\treturn results, nil\n}\n\nfunc main() {\n\t// Success case\n\tresults, err := processInput([]string{"1", "2", "3"})\n\tif err != nil {\n\t\tfmt.Println("Error:", err)\n\t} else {\n\t\tfmt.Println("Results:", results)\n\t}\n\n\t// Error case\n\t_, err = processInput([]string{"1", "abc", "3"})\n\tif err != nil {\n\t\tfmt.Println("Error:", err)\n\n\t\t// Unwrap to get the original error\n\t\tvar numErr *strconv.NumError\n\t\tif errors.As(err, &numErr) {\n\t\t\tfmt.Printf("NumError — Func: %s, Num: %s\\n", numErr.Func, numErr.Num)\n\t\t}\n\t}\n}'),
        md("## 🏋️ Exercise"),
        code('// Exercise: Write a safe file reader that:\n// 1. Opens a file (os.Open)\n// 2. Reads all content (io.ReadAll)\n// 3. Wraps errors with context at each step\n// 4. Returns ([]byte, error)\n// Test with both existing and non-existing files\n\n// YOUR CODE HERE'),
        md("## 🎯 Key Takeaways\n\n1. Always add context: `fmt.Errorf(\"context: %w\", err)`\n2. Use `%w` (not `%v`) to make errors unwrappable\n3. `errors.Is` walks the chain; `errors.As` extracts a type from the chain\n4. The **Errors-as-Values** pattern: multiple errors → collect them\n5. Keep error messages lowercase (Go convention)\n\n---")
    ]))

    save(os.path.join(base, "day-04-stdlib-tour.ipynb"), nb([
        md("# 🐹 Day 25: Standard Library Tour\n\nKey Go standard library packages every Gopher should know.\n\n---"),
        code('package main\n\nimport (\n\t"fmt"\n\t"os"\n\t"path/filepath"\n\t"runtime"\n\t"time"\n)\n\nfunc main() {\n\t// os package — system interface\n\tfmt.Println("OS:", runtime.GOOS)\n\tfmt.Println("Arch:", runtime.GOARCH)\n\tfmt.Println("CPUs:", runtime.NumCPU())\n\tfmt.Println("Hostname:", func() string { h, _ := os.Hostname(); return h }())\n\tfmt.Println("Working dir:", func() string { d, _ := os.Getwd(); return d }())\n\n\t// environment variables\n\tos.Setenv("MY_APP_DEBUG", "true")\n\tfmt.Println("DEBUG:", os.Getenv("MY_APP_DEBUG"))\n\n\t// filepath\n\tpath := filepath.Join("data", "users", "alice.json")\n\tfmt.Println("Path:", path)\n\tfmt.Println("Dir:", filepath.Dir(path))\n\tfmt.Println("Base:", filepath.Base(path))\n\tfmt.Println("Ext:", filepath.Ext(path))\n\n\t// time package\n\tnow := time.Now()\n\tfmt.Println("Now:", now.Format(time.RFC3339))\n\tfmt.Println("Year:", now.Year())\n\t\n\t// Parsing time\n\tt, _ := time.Parse("2006-01-02", "2026-03-09")\n\tfmt.Println("Parsed:", t)\n\tfmt.Println("Duration since:", time.Since(t).Round(time.Hour))\n}'),
        md("## 🎯 Key Standard Library Packages\n\n| Package | Purpose |\n|---------|--------|\n| `fmt` | Formatted I/O |\n| `os` | OS interface (files, env, processes) |\n| `io` | I/O primitives (Reader, Writer) |\n| `bufio` | Buffered I/O |\n| `strings` | String manipulation |\n| `strconv` | String conversions |\n| `sort` | Sorting algorithms |\n| `math` | Math functions |\n| `time` | Time and duration |\n| `encoding/json` | JSON encoding/decoding |\n| `net/http` | HTTP client and server |\n| `sync` | Synchronization primitives |\n| `context` | Request context |\n| `testing` | Test framework |\n| `log` | Simple logging |\n\n---")
    ]))

    save(os.path.join(base, "day-05-file-io.ipynb"), nb([
        md("# 🐹 Day 26: File I/O\n\nReading and writing files in Go.\n\n---"),
        code('package main\n\nimport (\n\t"bufio"\n\t"fmt"\n\t"io"\n\t"os"\n\t"strings"\n)\n\nfunc main() {\n\t// Write a file\n\tcontent := "Hello, Go!\\nLine 2\\nLine 3\\n"\n\terr := os.WriteFile("test.txt", []byte(content), 0644)\n\tif err != nil {\n\t\tfmt.Println("Write error:", err)\n\t\treturn\n\t}\n\tfmt.Println("Written test.txt")\n\n\t// Read entire file at once\n\tdata, err := os.ReadFile("test.txt")\n\tif err != nil {\n\t\tfmt.Println("Read error:", err)\n\t\treturn\n\t}\n\tfmt.Println("Content:", string(data))\n\n\t// Read line by line\n\tf, err := os.Open("test.txt")\n\tif err != nil {\n\t\tfmt.Println("Open error:", err)\n\t\treturn\n\t}\n\tdefer f.Close() // ALWAYS defer close!\n\n\tscanner := bufio.NewScanner(f)\n\tlineNum := 0\n\tfor scanner.Scan() {\n\t\tlineNum++\n\t\tfmt.Printf("  Line %d: %s\\n", lineNum, scanner.Text())\n\t}\n\n\t// Append to file\n\tf2, err := os.OpenFile("test.txt", os.O_APPEND|os.O_WRONLY, 0644)\n\tif err == nil {\n\t\tdefer f2.Close()\n\t\tfmt.Fprintln(f2, "Appended line!")\n\t}\n\n\t// Write with io.Writer interface\n\tvar buf strings.Builder\n\tio.WriteString(&buf, "hello")\n\tio.WriteString(&buf, " world")\n\tfmt.Println(buf.String())\n\n\t// Clean up\n\tos.Remove("test.txt")\n}'),
        md("## 🏋️ Exercise"),
        code('// Exercise: Write a program that reads a CSV file (create it first),\n// parses each line into a struct, and prints a formatted report\n// CSV format: name,age,city\n// Alice,30,London\n// Bob,25,New York\n\n// YOUR CODE HERE'),
        md("## 🎯 Key Takeaways\n\n1. `os.ReadFile`/`os.WriteFile` — simple file I/O\n2. `os.Open` (read-only) / `os.Create` (write) / `os.OpenFile` (flags)\n3. **Always `defer f.Close()`** right after opening\n4. `bufio.Scanner` — efficient line-by-line reading\n5. `bufio.Writer` — buffered writing (flush at end!)\n6. `io.ReadAll(r)` — read all from any Reader\n\n---")
    ]))

    save(os.path.join(base, "day-06-cli-args.ipynb"), nb([
        md("# 🐹 Day 27: Command-Line Arguments\n\nBuilding CLI tools with `os.Args` and the `flag` package.\n\n---"),
        code('package main\n\nimport (\n\t"flag"\n\t"fmt"\n\t"os"\n)\n\nfunc main() {\n\t// os.Args — raw arguments\n\tfmt.Println("Program:", os.Args[0])\n\tif len(os.Args) > 1 {\n\t\tfmt.Println("Arguments:", os.Args[1:])\n\t}\n\n\t// flag package — structured flags\n\tname := flag.String("name", "World", "Name to greet")\n\tcount := flag.Int("count", 1, "Number of times to greet")\n\tupper := flag.Bool("upper", false, "Use uppercase")\n\n\tflag.Parse() // Parse the flags\n\n\tgreeting := "Hello, " + *name + "!"\n\tif *upper {\n\t\tgreeting = strings.ToUpper(greeting)\n\t}\n\n\tfor i := 0; i < *count; i++ {\n\t\tfmt.Println(greeting)\n\t}\n\n\t// Remaining args after flags\n\tfmt.Println("Remaining args:", flag.Args())\n}'),
        md("## 🎯 Key Takeaways\n\n1. `os.Args[0]` = program name; `os.Args[1:]` = user arguments\n2. `flag.String/Int/Bool` define flags (returns pointer!)\n3. Call `flag.Parse()` to process flags\n4. `*flagVar` to get the value\n5. `flag.Args()` returns remaining non-flag arguments\n6. For complex CLI tools, use `github.com/spf13/cobra`\n\n---")
    ]))

    save(os.path.join(base, "day-07-mini-project-word-counter.ipynb"), nb([
        md("# 🐹 Day 28: Mini-Project — Word Counter\n\nBuild a `wc`-like command-line tool.\n\n---"),
        code('package main\n\nimport (\n\t"bufio"\n\t"flag"\n\t"fmt"\n\t"io"\n\t"os"\n\t"strings"\n)\n\ntype Stats struct {\n\tLines int\n\tWords int\n\tBytes int\n\tChars int\n}\n\nfunc countStats(r io.Reader) (Stats, error) {\n\tvar stats Stats\n\tscanner := bufio.NewScanner(r)\n\tfor scanner.Scan() {\n\t\tline := scanner.Text()\n\t\tstats.Lines++\n\t\tstats.Words += len(strings.Fields(line))\n\t\tstats.Bytes += len(line) + 1 // +1 for newline\n\t\tstats.Chars += len([]rune(line)) + 1\n\t}\n\treturn stats, scanner.Err()\n}\n\nfunc main() {\n\tshowLines := flag.Bool("l", false, "Count lines")\n\tshowWords := flag.Bool("w", false, "Count words")\n\tshowBytes := flag.Bool("c", false, "Count bytes")\n\tshowChars := flag.Bool("m", false, "Count characters")\n\tflag.Parse()\n\n\t// Default: show all\n\tshowAll := !*showLines && !*showWords && !*showBytes && !*showChars\n\n\tvar r io.Reader = os.Stdin\n\tfilename := "stdin"\n\n\tif len(flag.Args()) > 0 {\n\t\tfilename = flag.Args()[0]\n\t\tf, err := os.Open(filename)\n\t\tif err != nil {\n\t\t\tfmt.Fprintf(os.Stderr, "wc: %s: %v\\n", filename, err)\n\t\t\tos.Exit(1)\n\t\t}\n\t\tdefer f.Close()\n\t\tr = f\n\t}\n\n\tstats, err := countStats(r)\n\tif err != nil {\n\t\tfmt.Fprintf(os.Stderr, "wc: %v\\n", err)\n\t\tos.Exit(1)\n\t}\n\n\tvar parts []string\n\tif showAll || *showLines {\n\t\tparts = append(parts, fmt.Sprintf("%8d lines", stats.Lines))\n\t}\n\tif showAll || *showWords {\n\t\tparts = append(parts, fmt.Sprintf("%8d words", stats.Words))\n\t}\n\tif showAll || *showBytes {\n\t\tparts = append(parts, fmt.Sprintf("%8d bytes", stats.Bytes))\n\t}\n\tif showAll || *showChars {\n\t\tparts = append(parts, fmt.Sprintf("%8d chars", stats.Chars))\n\t}\n\n\tfmt.Printf("%s %s\\n", strings.Join(parts, ""), filename)\n}'),
        md("## 🎯 Month 1 Checkpoint\n\n- [ ] Can write, compile, and structure Go programs\n- [ ] Comfortable with all basic types and operators\n- [ ] Know slices, maps, structs inside out\n- [ ] Can use interfaces and embedding\n- [ ] Understand goroutines and channels at a basic level\n- [ ] Can handle errors idiomatically\n- [ ] Know how to use key standard library packages\n- [ ] Can build a working CLI tool\n\n---\n**Month 2:** Concurrency deep dive! 🚀")
    ]))

month01_week04()

print("\n✅ Month 1 complete!")

# ─────────────────────────────────────────────────────────────────────────────
# MONTH 2 — CONCURRENCY
# ─────────────────────────────────────────────────────────────────────────────
def generate_month2():
    topics = [
        # Week 1
        ("week-01", "day-01", "goroutines-deep-dive", "Goroutines Deep Dive", [
            md("# 🐹 Day 29: Goroutines Deep Dive\n\nUnder the hood of Go's concurrency model.\n\n---"),
            md("## 🔧 The Go Scheduler\n\nGo uses an **M:N threading model**:\n- **M** goroutines multiplexed over **N** OS threads\n- The scheduler (part of the Go runtime) handles this automatically\n- `GOMAXPROCS` = number of OS threads that can execute Go code simultaneously (default = number of CPUs)"),
            code('package main\n\nimport (\n\t"fmt"\n\t"runtime"\n\t"sync"\n\t"time"\n)\n\nfunc main() {\n\tfmt.Printf("GOMAXPROCS: %d\\n", runtime.GOMAXPROCS(0))\n\tfmt.Printf("NumCPU: %d\\n", runtime.NumCPU())\n\n\t// Goroutine leak example (DON\'T do this!)\n\t// for { go doSomething() } -- goroutines accumulate!\n\n\t// Always use WaitGroup or channels to coordinate\n\tvar wg sync.WaitGroup\n\tfor i := 0; i < 5; i++ {\n\t\twg.Add(1)\n\t\tgo func(id int) {\n\t\t\tdefer wg.Done()\n\t\t\ttime.Sleep(time.Duration(id) * 10 * time.Millisecond)\n\t\t\tfmt.Printf("Goroutine %d done\\n", id)\n\t\t}(i)\n\t}\n\twg.Wait()\n\tfmt.Printf("Active goroutines: %d\\n", runtime.NumGoroutine())\n}'),
            md("## 🏋️ Exercise"),
            code('// Exercise: Create a goroutine pool that processes jobs from a channel.\n// 5 workers, 20 jobs, each job sleeps a random amount then returns its result.\n\n// YOUR CODE HERE'),
            md("## 🎯 Key Takeaways\n\n1. `GOMAXPROCS` controls parallelism (not concurrency)\n2. Goroutines are cheap: stack starts at 2KB, grows/shrinks dynamically\n3. Always ensure goroutines can exit — goroutine leaks are real!\n4. Use `sync.WaitGroup` to wait for a group of goroutines\n5. `runtime.NumGoroutine()` to check current goroutine count\n\n---"),
        ]),
        ("week-01", "day-02", "channels-deep-dive", "Channels Deep Dive", [
            md("# 🐹 Day 30: Channels Deep Dive\n\nMastering Go's primary communication primitive.\n\n---"),
            code('package main\n\nimport "fmt"\n\nfunc main() {\n\t// Directional channels — enforce send/receive at compile time\n\tproduceCh := make(chan int, 5)\n\n\t// Producer — can only send\n\tgo func(ch chan<- int) {\n\t\tfor i := 0; i < 5; i++ {\n\t\t\tch <- i * i\n\t\t}\n\t\tclose(ch)\n\t}(produceCh)\n\n\t// Consumer — can only receive\n\tgo func(ch <-chan int) {\n\t\tfor v := range ch {\n\t\t\tfmt.Println("Received:", v)\n\t\t}\n\t}(produceCh)\n\n\t// Nil channel blocks forever\n\tvar nilCh chan int\n\tselect {\n\tcase v := <-nilCh:\n\t\tfmt.Println("Received from nil:", v) // never executes\n\tdefault:\n\t\tfmt.Println("Nil channel: default taken")\n\t}\n}'),
            md("## 🏋️ Exercise"),
            code('// Exercise: Implement a done channel pattern:\n// A goroutine generates numbers until it receives a signal on done channel.\n// After 100ms, signal done and collect all generated numbers.\n\n// YOUR CODE HERE'),
            md("## 🎯 Key Takeaways\n\n1. `chan<- T` = send-only; `<-chan T` = receive-only\n2. Nil channels block forever — useful in select to \"disable\" a case\n3. `close(ch)` from sender only — receiving from closed channel yields zero value\n4. Use done channels (or context) for cancellation\n\n---"),
        ]),
        ("week-01", "day-03", "select-timeout", "Select & Timeout Patterns", [
            md("# 🐹 Day 31: Select & Timeout Patterns\n\n---"),
            code('package main\n\nimport (\n\t"fmt"\n\t"time"\n)\n\nfunc fetchWithTimeout(id int, timeout time.Duration) (string, error) {\n\tresultCh := make(chan string, 1)\n\n\tgo func() {\n\t\t// Simulate work\n\t\ttime.Sleep(time.Duration(id*100) * time.Millisecond)\n\t\tresultCh <- fmt.Sprintf("result from worker %d", id)\n\t}()\n\n\tselect {\n\tcase result := <-resultCh:\n\t\treturn result, nil\n\tcase <-time.After(timeout):\n\t\treturn "", fmt.Errorf("worker %d timed out after %v", id, timeout)\n\t}\n}\n\nfunc main() {\n\tfor i := 1; i <= 5; i++ {\n\t\tresult, err := fetchWithTimeout(i, 250*time.Millisecond)\n\t\tif err != nil {\n\t\t\tfmt.Printf("Worker %d: %v\\n", i, err)\n\t\t} else {\n\t\t\tfmt.Printf("Worker %d: %s\\n", i, result)\n\t\t}\n\t}\n}'),
            md("## 🏋️ Exercise"),
            code('// Exercise: Implement a \"first result wins\" pattern:\n// Send the same request to 3 different \"servers\" (goroutines with different delays)\n// Return the first result and cancel the others using a done channel\n\n// YOUR CODE HERE'),
            md("## 🎯 Key Takeaways\n\n1. `select` picks the first ready case (random if tie)\n2. `select` with `default` = non-blocking\n3. `time.After(d)` = timeout pattern\n4. `time.Tick(d)` = periodic timer (prefer `time.NewTicker` for cleanup)\n5. \"First result wins\" pattern useful for redundant requests\n\n---"),
        ]),
        ("week-01", "day-04", "fan-out-fan-in", "Fan-Out & Fan-In Patterns", [
            md("# 🐹 Day 32: Fan-Out & Fan-In\n\nDistributing work and collecting results.\n\n---"),
            code('package main\n\nimport (\n\t"fmt"\n\t"sync"\n)\n\n// Fan-out: distribute work to multiple workers\n// Fan-in: merge multiple result channels into one\n\nfunc generate(nums ...int) <-chan int {\n\tout := make(chan int)\n\tgo func() {\n\t\tfor _, n := range nums {\n\t\t\tout <- n\n\t\t}\n\t\tclose(out)\n\t}()\n\treturn out\n}\n\nfunc square(in <-chan int) <-chan int {\n\tout := make(chan int)\n\tgo func() {\n\t\tfor n := range in {\n\t\t\tout <- n * n\n\t\t}\n\t\tclose(out)\n\t}()\n\treturn out\n}\n\nfunc merge(channels ...<-chan int) <-chan int {\n\tout := make(chan int)\n\tvar wg sync.WaitGroup\n\n\tcollect := func(ch <-chan int) {\n\t\tdefer wg.Done()\n\t\tfor v := range ch {\n\t\t\tout <- v\n\t\t}\n\t}\n\n\twg.Add(len(channels))\n\tfor _, ch := range channels {\n\t\tgo collect(ch)\n\t}\n\n\tgo func() {\n\t\twg.Wait()\n\t\tclose(out)\n\t}()\n\treturn out\n}\n\nfunc main() {\n\t// Pipeline: generate → fan-out to 3 squares → fan-in\n\tnums := generate(1, 2, 3, 4, 5, 6, 7, 8, 9, 10)\n\n\t// Fan-out: 3 square workers\n\tc1 := square(nums)\n\tc2 := square(nums)\n\tc3 := square(nums)\n\n\t// Fan-in\n\tfor result := range merge(c1, c2, c3) {\n\t\tfmt.Print(result, " ")\n\t}\n\tfmt.Println()\n}'),
            md("## 🏋️ Exercise"),
            code('// Exercise: Build a word count pipeline:\n// Stage 1: read lines from a string slice\n// Stage 2: split each line into words (fan-out to 3 workers)\n// Stage 3: count words (fan-in results)\n// Print total word count\n\n// YOUR CODE HERE'),
            md("## 🎯 Key Takeaways\n\n1. **Fan-out**: one source, multiple workers — scale processing\n2. **Fan-in**: merge multiple channels into one — collect results\n3. **Pipeline**: chain of channels + goroutines — great for streaming data\n4. Use `sync.WaitGroup` in merge to know when all sources are done\n5. Pipelines compose naturally in Go\n\n---"),
        ]),
        ("week-01", "day-05", "worker-pool", "Worker Pool Pattern", [
            md("# 🐹 Day 33: Worker Pool\n\nControlled concurrency — a fixed number of workers.\n\n---"),
            code('package main\n\nimport (\n\t"fmt"\n\t"math/rand"\n\t"sync"\n\t"time"\n)\n\ntype Job struct {\n\tID int\n}\n\ntype Result struct {\n\tJob    Job\n\tOutput int\n}\n\nfunc worker(id int, jobs <-chan Job, results chan<- Result, wg *sync.WaitGroup) {\n\tdefer wg.Done()\n\tfor job := range jobs {\n\t\t// Simulate work\n\t\tdelay := time.Duration(rand.Intn(100)) * time.Millisecond\n\t\ttime.Sleep(delay)\n\t\tresults <- Result{Job: job, Output: job.ID * job.ID}\n\t\tfmt.Printf("Worker %d processed job %d in %v\\n", id, job.ID, delay)\n\t}\n}\n\nfunc main() {\n\tconst numWorkers = 3\n\tconst numJobs = 10\n\n\tjobs := make(chan Job, numJobs)\n\tresults := make(chan Result, numJobs)\n\n\t// Start workers\n\tvar wg sync.WaitGroup\n\tfor w := 1; w <= numWorkers; w++ {\n\t\twg.Add(1)\n\t\tgo worker(w, jobs, results, &wg)\n\t}\n\n\t// Send jobs\n\tfor j := 1; j <= numJobs; j++ {\n\t\tjobs <- Job{ID: j}\n\t}\n\tclose(jobs)\n\n\t// Wait and close results\n\tgo func() {\n\t\twg.Wait()\n\t\tclose(results)\n\t}()\n\n\t// Collect results\n\ttotal := 0\n\tfor r := range results {\n\t\ttotal += r.Output\n\t}\n\tfmt.Printf("\\nTotal of all squares: %d\\n", total)\n}'),
            md("## 🏋️ Exercise"),
            code('// Exercise: Build a worker pool that downloads URLs (simulate with time.Sleep)\n// - 5 workers, 20 URLs\n// - Track success/failure for each URL\n// - Print final stats: total, succeeded, failed, total time\n\n// YOUR CODE HERE'),
            md("## 🎯 Key Takeaways\n\n1. Worker pool = bounded goroutines + jobs channel + results channel\n2. `close(jobs)` signals workers to stop (range over jobs channel)\n3. WaitGroup tracks worker completion; close results when all done\n4. Bounded concurrency prevents resource exhaustion\n5. Number of workers is a tuning parameter — profile to find optimum\n\n---"),
        ]),
        ("week-01", "day-06", "pipeline-cancellation", "Pipeline with Cancellation", [
            md("# 🐹 Day 34: Pipeline with Cancellation\n\nStopping pipelines gracefully.\n\n---"),
            code('package main\n\nimport (\n\t"fmt"\n\t"time"\n)\n\nfunc gen(done <-chan struct{}, nums ...int) <-chan int {\n\tout := make(chan int)\n\tgo func() {\n\t\tdefer close(out)\n\t\tfor _, n := range nums {\n\t\t\tselect {\n\t\t\tcase out <- n:\n\t\t\tcase <-done:\n\t\t\t\treturn // cancel!\n\t\t\t}\n\t\t}\n\t}()\n\treturn out\n}\n\nfunc slowSquare(done <-chan struct{}, in <-chan int) <-chan int {\n\tout := make(chan int)\n\tgo func() {\n\t\tdefer close(out)\n\t\tfor n := range in {\n\t\t\ttime.Sleep(10 * time.Millisecond)\n\t\t\tselect {\n\t\t\tcase out <- n * n:\n\t\t\tcase <-done:\n\t\t\t\treturn\n\t\t\t}\n\t\t}\n\t}()\n\treturn out\n}\n\nfunc main() {\n\tdone := make(chan struct{})\n\tdefer close(done) // cancel everything on exit\n\n\tin := gen(done, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10)\n\tout := slowSquare(done, in)\n\n\t// Only consume first 3 results, then cancel\n\tfor i := 0; i < 3; i++ {\n\t\tv := <-out\n\t\tfmt.Println("Got:", v)\n\t}\n\t// done channel closed by defer — all goroutines exit\n\tfmt.Println("Cancelled!")\n}'),
            md("## 🎯 Key Takeaways\n\n1. Use a `done` channel to signal cancellation to all pipeline stages\n2. Each stage: `select { case out <- v: case <-done: return }`\n3. `defer close(done)` ensures cleanup even on early return\n4. In Month 2 Week 3, we'll replace done channels with `context.Context`\n\n---"),
        ]),
        ("week-01", "day-07", "mini-project-web-crawler", "Mini-Project: Concurrent Web Crawler", [
            md("# 🐹 Day 35: Mini-Project — Concurrent Web Crawler\n\nA BFS web crawler using goroutines and channels.\n\n---"),
            code('package main\n\nimport (\n\t"fmt"\n\t"sync"\n)\n\n// Simulated fetcher\ntype Fetcher interface {\n\tFetch(url string) (body string, urls []string, err error)\n}\n\ntype fakeFetcher map[string]*fakeResult\n\ntype fakeResult struct {\n\tbody string\n\turls []string\n}\n\nfunc (f fakeFetcher) Fetch(url string) (string, []string, error) {\n\tif res, ok := f[url]; ok {\n\t\treturn res.body, res.urls, nil\n\t}\n\treturn "", nil, fmt.Errorf("not found: %s", url)\n}\n\nvar fetcher = fakeFetcher{\n\t"https://go.dev/": {body: "Go home page", urls: []string{\n\t\t"https://go.dev/doc/", "https://go.dev/blog/",\n\t}},\n\t"https://go.dev/doc/": {body: "Go docs", urls: []string{\n\t\t"https://go.dev/", "https://go.dev/blog/",\n\t}},\n\t"https://go.dev/blog/": {body: "Go blog", urls: []string{\n\t\t"https://go.dev/",\n\t}},\n}\n\nfunc crawl(url string, fetcher Fetcher) {\n\tvar mu sync.Mutex\n\tvisited := make(map[string]bool)\n\tvar wg sync.WaitGroup\n\n\tvar visit func(string)\n\tvisit = func(u string) {\n\t\tdefer wg.Done()\n\t\tmu.Lock()\n\t\tif visited[u] {\n\t\t\tmu.Unlock()\n\t\t\treturn\n\t\t}\n\t\tvisited[u] = true\n\t\tmu.Unlock()\n\n\t\tbody, urls, err := fetcher.Fetch(u)\n\t\tif err != nil {\n\t\t\tfmt.Printf("ERROR: %v\\n", err)\n\t\t\treturn\n\t\t}\n\t\tfmt.Printf("✓ %s: %q\\n", u, body)\n\n\t\tfor _, next := range urls {\n\t\t\twg.Add(1)\n\t\t\tgo visit(next)\n\t\t}\n\t}\n\n\twg.Add(1)\n\tgo visit(url)\n\twg.Wait()\n}\n\nfunc main() {\n\tcrawl("https://go.dev/", fetcher)\n}'),
            md("## 🎯 Week 5 Checkpoint\n\n- [ ] Understand Go scheduler and GOMAXPROCS\n- [ ] Can implement fan-out, fan-in, and pipeline patterns\n- [ ] Can build a worker pool\n- [ ] Know how to cancel goroutines with done channels\n\n---"),
        ]),
    ]

    for week, day_num, slug, title, cells in topics:
        path = os.path.join(BASE, "month-02-concurrency", week, f"{day_num}-{slug}.ipynb")
        save(path, nb(cells))

    # Week 2 — sync primitives
    week2_topics = [
        ("sync-mutex", "Mutex & RWMutex", [
            md("# 🐹 Day 36: sync.Mutex & sync.RWMutex\n\nProtecting shared state in concurrent programs.\n\n---"),
            code('package main\n\nimport (\n\t"fmt"\n\t"sync"\n)\n\ntype SafeCounter struct {\n\tmu sync.Mutex\n\tv  map[string]int\n}\n\nfunc (c *SafeCounter) Inc(key string) {\n\tc.mu.Lock()\n\tdefer c.mu.Unlock()\n\tc.v[key]++\n}\n\nfunc (c *SafeCounter) Value(key string) int {\n\tc.mu.Lock()\n\tdefer c.mu.Unlock()\n\treturn c.v[key]\n}\n\n// RWMutex — multiple readers OR one writer\ntype Cache struct {\n\tmu    sync.RWMutex\n\tstore map[string]string\n}\n\nfunc (c *Cache) Get(key string) (string, bool) {\n\tc.mu.RLock() // Multiple goroutines can hold RLock simultaneously\n\tdefer c.mu.RUnlock()\n\tv, ok := c.store[key]\n\treturn v, ok\n}\n\nfunc (c *Cache) Set(key, value string) {\n\tc.mu.Lock() // Exclusive access\n\tdefer c.mu.Unlock()\n\tc.store[key] = value\n}\n\nfunc main() {\n\tc := &SafeCounter{v: make(map[string]int)}\n\tvar wg sync.WaitGroup\n\n\tfor i := 0; i < 1000; i++ {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tc.Inc("key")\n\t\t}()\n\t}\n\twg.Wait()\n\tfmt.Println("Counter:", c.Value("key")) // always 1000\n\n\tcache := &Cache{store: make(map[string]string)}\n\tcache.Set("go", "awesome")\n\tv, _ := cache.Get("go")\n\tfmt.Println("Cache:", v)\n}'),
            md("## 🎯 Key Takeaways\n\n1. `sync.Mutex`: `Lock()` / `Unlock()` — exclusive access\n2. Always `defer mu.Unlock()` right after `Lock()`\n3. `sync.RWMutex`: `RLock()`/`RUnlock()` for readers, `Lock()`/`Unlock()` for writers\n4. Use RWMutex when reads >> writes\n5. Never copy a mutex — always use pointer `*sync.Mutex`\n\n---"),
        ]),
        ("sync-waitgroup-once", "WaitGroup, Once & sync.Map", [
            md("# 🐹 Day 37: WaitGroup, Once, and sync.Map\n\n---"),
            code('package main\n\nimport (\n\t"fmt"\n\t"sync"\n)\n\n// sync.Once — run exactly once\nvar (\n\tinstance *expensiveObject\n\tonce     sync.Once\n)\n\ntype expensiveObject struct {\n\tvalue string\n}\n\nfunc getExpensiveObject() *expensiveObject {\n\tonce.Do(func() {\n\t\tfmt.Println("Creating expensive object...")\n\t\tinstance = &expensiveObject{value: "initialized"}\n\t})\n\treturn instance\n}\n\nfunc main() {\n\tvar wg sync.WaitGroup\n\tfor i := 0; i < 5; i++ {\n\t\twg.Add(1)\n\t\tgo func(id int) {\n\t\t\tdefer wg.Done()\n\t\t\tobj := getExpensiveObject()\n\t\t\tfmt.Printf("Goroutine %d got: %s\\n", id, obj.value)\n\t\t}(i)\n\t}\n\twg.Wait()\n\t// "Creating expensive object..." prints ONCE!\n\n\t// sync.Map — concurrent-safe map\n\tvar m sync.Map\n\tm.Store("key1", "value1")\n\tm.Store("key2", "value2")\n\n\tv, ok := m.Load("key1")\n\tfmt.Println(v, ok)\n\n\tm.Range(func(k, v interface{}) bool {\n\t\tfmt.Printf("  %s: %s\\n", k, v)\n\t\treturn true // continue iteration\n\t})\n}'),
            md("## 🎯 Key Takeaways\n\n1. `sync.WaitGroup`: `Add(n)`, `Done()` (in goroutine), `Wait()` (in main)\n2. `sync.Once.Do(f)` — runs f exactly once, regardless of how many goroutines call it\n3. Perfect for lazy initialization and singletons\n4. `sync.Map`: concurrent-safe map, use for read-heavy or dynamic key sets\n5. Prefer `sync.Mutex` + regular map when you need more control\n\n---"),
        ]),
        ("atomic-operations", "Atomic Operations", [
            md("# 🐹 Day 38: Atomic Operations\n\nLock-free programming with sync/atomic.\n\n---"),
            code('package main\n\nimport (\n\t"fmt"\n\t"sync"\n\t"sync/atomic"\n)\n\nfunc main() {\n\t// atomic counter — no mutex needed!\n\tvar counter int64\n\tvar wg sync.WaitGroup\n\n\tfor i := 0; i < 1000; i++ {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tatomic.AddInt64(&counter, 1)\n\t\t}()\n\t}\n\twg.Wait()\n\tfmt.Println("Counter:", atomic.LoadInt64(&counter)) // 1000\n\n\t// CompareAndSwap — optimistic locking\n\tvar flag int32\n\tif atomic.CompareAndSwapInt32(&flag, 0, 1) {\n\t\tfmt.Println("CAS succeeded: flag set to 1")\n\t}\n\tif !atomic.CompareAndSwapInt32(&flag, 0, 1) {\n\t\tfmt.Println("CAS failed: flag was already 1")\n\t}\n\n\t// atomic.Value — store any type atomically\n\tvar config atomic.Value\n\tconfig.Store(map[string]string{"host": "localhost", "port": "8080"})\n\n\tcfg := config.Load().(map[string]string)\n\tfmt.Println("Config:", cfg)\n}'),
            md("## 🎯 Key Takeaways\n\n1. `atomic.AddInt64`, `LoadInt64`, `StoreInt64` — lock-free operations\n2. Use atomic for simple counters/flags where mutex is overkill\n3. `atomic.CompareAndSwapT` — optimistic locking\n4. `atomic.Value` — store/load any value atomically\n5. Atomics are faster than mutexes but harder to reason about\n\n---"),
        ]),
        ("race-detector", "Race Conditions & Race Detector", [
            md("# 🐹 Day 39: Race Conditions & the Race Detector\n\n---"),
            code('package main\n\nimport (\n\t"fmt"\n\t"sync"\n)\n\n// This has a data race! Run with: go run -race main.go\nfunc withRace() {\n\tvar counter int\n\tvar wg sync.WaitGroup\n\tfor i := 0; i < 1000; i++ {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tcounter++ // RACE: concurrent read+write!\n\t\t}()\n\t}\n\twg.Wait()\n\tfmt.Println("(racy) counter:", counter) // unpredictable!\n}\n\n// Fixed with mutex\nfunc withMutex() {\n\tvar counter int\n\tvar mu sync.Mutex\n\tvar wg sync.WaitGroup\n\tfor i := 0; i < 1000; i++ {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tmu.Lock()\n\t\t\tcounter++\n\t\t\tmu.Unlock()\n\t\t}()\n\t}\n\twg.Wait()\n\tfmt.Println("(safe) counter:", counter) // always 1000\n}\n\nfunc main() {\n\tfmt.Println("Run with: go run -race main.go")\n\t// withRace()  // would trigger race detector\n\twithMutex()\n}'),
            md("## 🎯 Key Takeaways\n\n1. A **data race** = two goroutines access the same variable concurrently, at least one writing\n2. Run `go test -race` and `go run -race` to detect races\n3. The race detector is invaluable — use it in CI!\n4. Common fixes: mutex, channel communication, atomic operations\n5. Races are undefined behavior — don't rationalize them away\n\n---"),
        ]),
        ("concurrent-patterns", "Concurrent Patterns", [
            md("# 🐹 Day 40: Advanced Concurrency Patterns\n\n---"),
            code('package main\n\nimport (\n\t"fmt"\n\t"sync"\n)\n\n// Semaphore pattern — limit concurrent operations\ntype Semaphore chan struct{}\n\nfunc NewSemaphore(n int) Semaphore {\n\treturn make(chan struct{}, n)\n}\n\nfunc (s Semaphore) Acquire() { s <- struct{}{} }\nfunc (s Semaphore) Release() { <-s }\n\nfunc main() {\n\t// Allow max 3 concurrent operations\n\tsem := NewSemaphore(3)\n\tvar wg sync.WaitGroup\n\n\tfor i := 0; i < 10; i++ {\n\t\twg.Add(1)\n\t\tgo func(id int) {\n\t\t\tdefer wg.Done()\n\t\t\tsem.Acquire()\n\t\t\tdefer sem.Release()\n\t\t\tfmt.Printf("Running %d (cap: %d/%d)\\n", id, len(sem), cap(sem))\n\t\t}(i)\n\t}\n\twg.Wait()\n}'),
            md("## 🎯 Key Takeaways\n\n1. **Semaphore** = buffered channel — limit concurrent operations\n2. **Once** = lazy singleton initialization\n3. **Mutex** = protect critical sections\n4. Design principle: minimize shared state, prefer message passing\n\n---"),
        ]),
        ("concurrent-patterns-2", "More Patterns: Pub/Sub, Rate Limiter", [
            md("# 🐹 Day 41: Pub/Sub and Rate Limiter Patterns\n\n---"),
            code('package main\n\nimport (\n\t"fmt"\n\t"time"\n)\n\n// Simple rate limiter using time.Ticker\nfunc main() {\n\t// Rate limiter: 5 requests per second\n\trequests := make(chan int, 10)\n\tfor i := 1; i <= 10; i++ {\n\t\trequests <- i\n\t}\n\tclose(requests)\n\n\tlimiter := time.NewTicker(200 * time.Millisecond)\n\tdefer limiter.Stop()\n\n\tfor req := range requests {\n\t\t<-limiter.C // wait for tick\n\t\tfmt.Printf("request %d processed at %s\\n", req,\n\t\t\ttime.Now().Format("15:04:05.000"))\n\t}\n}'),
            md("## 🎯 Key Takeaways\n\n1. `time.NewTicker(d)` — periodic timer with cleanup via `Stop()`\n2. Rate limiting pattern: consume from ticker before processing\n3. Burst limiting: use buffered ticker channel\n\n---"),
        ]),
        ("mini-project-concurrent-cache", "Mini-Project: Concurrent Cache", [
            md("# 🐹 Day 42: Mini-Project — Concurrent Cache\n\nA thread-safe, TTL-based in-memory cache.\n\n---"),
            code('package main\n\nimport (\n\t"fmt"\n\t"sync"\n\t"time"\n)\n\ntype entry struct {\n\tvalue   interface{}\n\texpires time.Time\n}\n\ntype Cache struct {\n\tmu      sync.RWMutex\n\tstore   map[string]entry\n\tdefTTL  time.Duration\n}\n\nfunc NewCache(defaultTTL time.Duration) *Cache {\n\tc := &Cache{\n\t\tstore:  make(map[string]entry),\n\t\tdefTTL: defaultTTL,\n\t}\n\tgo c.janitor() // background cleanup\n\treturn c\n}\n\nfunc (c *Cache) Set(key string, value interface{}, ttl ...time.Duration) {\n\td := c.defTTL\n\tif len(ttl) > 0 {\n\t\td = ttl[0]\n\t}\n\tc.mu.Lock()\n\tdefer c.mu.Unlock()\n\tc.store[key] = entry{value: value, expires: time.Now().Add(d)}\n}\n\nfunc (c *Cache) Get(key string) (interface{}, bool) {\n\tc.mu.RLock()\n\tdefer c.mu.RUnlock()\n\tif e, ok := c.store[key]; ok && time.Now().Before(e.expires) {\n\t\treturn e.value, true\n\t}\n\treturn nil, false\n}\n\nfunc (c *Cache) Delete(key string) {\n\tc.mu.Lock()\n\tdefer c.mu.Unlock()\n\tdelete(c.store, key)\n}\n\nfunc (c *Cache) janitor() {\n\tticker := time.NewTicker(c.defTTL / 2)\n\tdefer ticker.Stop()\n\tfor range ticker.C {\n\t\tnow := time.Now()\n\t\tc.mu.Lock()\n\t\tfor k, e := range c.store {\n\t\t\tif now.After(e.expires) {\n\t\t\t\tdelete(c.store, k)\n\t\t\t}\n\t\t}\n\t\tc.mu.Unlock()\n\t}\n}\n\nfunc main() {\n\tcache := NewCache(500 * time.Millisecond)\n\n\tcache.Set("user:1", "Alice")\n\tcache.Set("user:2", "Bob", 200*time.Millisecond)\n\n\tif v, ok := cache.Get("user:1"); ok {\n\t\tfmt.Println("user:1:", v)\n\t}\n\n\ttime.Sleep(300 * time.Millisecond)\n\tif _, ok := cache.Get("user:2"); !ok {\n\t\tfmt.Println("user:2 expired!")\n\t}\n\tif v, ok := cache.Get("user:1"); ok {\n\t\tfmt.Println("user:1 still there:", v)\n\t}\n}'),
            md("## 🎯 Week 6 Checkpoint\n\n- [ ] Can protect shared state with sync.Mutex and sync.RWMutex\n- [ ] Understand sync.WaitGroup and sync.Once\n- [ ] Know when to use atomic operations\n- [ ] Can use the race detector\n- [ ] Have implemented common concurrency patterns\n\n---"),
        ]),
    ]

    for day_idx, (slug, title, cells) in enumerate(week2_topics):
        day_num = f"day-{day_idx+1:02d}"
        path = os.path.join(BASE, "month-02-concurrency", "week-02", f"{day_num}-{slug}.ipynb")
        save(path, nb(cells))

    # Week 3 — Context
    context_topics = [
        ("context-basics", "Context Package Basics", [
            md("# 🐹 Day 43: The Context Package\n\nPropagating cancellation, deadlines, and values.\n\n---"),
            code('package main\n\nimport (\n\t"context"\n\t"fmt"\n\t"time"\n)\n\nfunc doWork(ctx context.Context, id int) error {\n\tfor {\n\t\tselect {\n\t\tcase <-ctx.Done():\n\t\t\treturn ctx.Err()\n\t\tcase <-time.After(100 * time.Millisecond):\n\t\t\tfmt.Printf("Worker %d: tick\\n", id)\n\t\t}\n\t}\n}\n\nfunc main() {\n\t// WithCancel\n\tctx, cancel := context.WithCancel(context.Background())\n\tgo doWork(ctx, 1)\n\ttime.Sleep(350 * time.Millisecond)\n\tcancel() // signal cancellation\n\ttime.Sleep(50 * time.Millisecond)\n\n\t// WithTimeout\n\tctx2, cancel2 := context.WithTimeout(context.Background(), 200*time.Millisecond)\n\tdefer cancel2()\n\tgo doWork(ctx2, 2)\n\t<-ctx2.Done()\n\tfmt.Println("ctx2 done:", ctx2.Err())\n\n\t// WithDeadline\n\tdeadline := time.Now().Add(300 * time.Millisecond)\n\tctx3, cancel3 := context.WithDeadline(context.Background(), deadline)\n\tdefer cancel3()\n\tfmt.Println("Deadline:", deadline.Format("15:04:05.000"))\n}'),
            md("## 🎯 Key Takeaways\n\n1. `context.Background()` — root context (always available)\n2. `context.WithCancel(ctx)` → `cancel()` — manual cancellation\n3. `context.WithTimeout(ctx, d)` — auto-cancel after duration\n4. `context.WithDeadline(ctx, t)` — auto-cancel at absolute time\n5. Always call cancel even if context expires (prevents leak)\n6. Pass context as **first parameter** by convention: `func f(ctx context.Context, ...)`\n\n---"),
        ]),
        ("context-values", "Context Values & Propagation", [
            md("# 🐹 Day 44: Context Values\n\nPassing request-scoped data through the call chain.\n\n---"),
            code('package main\n\nimport (\n\t"context"\n\t"fmt"\n)\n\n// Use unexported type for context keys to avoid collisions\ntype contextKey string\n\nconst (\n\tuserIDKey    contextKey = "userID"\n\trequestIDKey contextKey = "requestID"\n)\n\nfunc withUserID(ctx context.Context, id string) context.Context {\n\treturn context.WithValue(ctx, userIDKey, id)\n}\n\nfunc userIDFromCtx(ctx context.Context) (string, bool) {\n\tid, ok := ctx.Value(userIDKey).(string)\n\treturn id, ok\n}\n\nfunc handler(ctx context.Context) {\n\tuserID, _ := userIDFromCtx(ctx)\n\treqID := ctx.Value(requestIDKey)\n\tfmt.Printf("Handler: userID=%s requestID=%v\\n", userID, reqID)\n\tdatabaseQuery(ctx)\n}\n\nfunc databaseQuery(ctx context.Context) {\n\tuserID, _ := userIDFromCtx(ctx)\n\tfmt.Printf("DB Query for user: %s\\n", userID)\n}\n\nfunc main() {\n\tctx := context.Background()\n\tctx = withUserID(ctx, "user-123")\n\tctx = context.WithValue(ctx, requestIDKey, "req-456")\n\thandler(ctx)\n}'),
            md("## 🎯 Key Takeaways\n\n1. Use `context.WithValue(ctx, key, val)` for request-scoped data\n2. Use **unexported custom types** as keys to prevent collisions\n3. Context values propagate down the call chain\n4. Only put truly request-scoped data in context (user ID, trace ID, auth token)\n5. Don't put business logic data or optional parameters in context\n\n---"),
        ]),
        ("http-context", "HTTP with Context", [
            md("# 🐹 Day 45: HTTP with Context\n\nContext in HTTP requests and servers.\n\n---"),
            code('package main\n\nimport (\n\t"context"\n\t"fmt"\n\t"net/http"\n\t"time"\n)\n\nfunc fetchURL(ctx context.Context, url string) (string, error) {\n\treq, err := http.NewRequestWithContext(ctx, "GET", url, nil)\n\tif err != nil {\n\t\treturn "", err\n\t}\n\n\tclient := &http.Client{Timeout: 5 * time.Second}\n\tresp, err := client.Do(req)\n\tif err != nil {\n\t\treturn "", err\n\t}\n\tdefer resp.Body.Close()\n\treturn fmt.Sprintf("Status: %s", resp.Status), nil\n}\n\nfunc main() {\n\t// Context-aware HTTP request\n\tctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)\n\tdefer cancel()\n\n\tresult, err := fetchURL(ctx, "https://go.dev")\n\tif err != nil {\n\t\tfmt.Println("Error:", err)\n\t} else {\n\t\tfmt.Println(result)\n\t}\n\n\t// HTTP server reads context from request\n\thttp.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {\n\t\t// r.Context() has cancellation from client disconnect\n\t\tctx := r.Context()\n\t\tselect {\n\t\tcase <-time.After(100 * time.Millisecond):\n\t\t\tfmt.Fprintln(w, "Hello!")\n\t\tcase <-ctx.Done():\n\t\t\thttp.Error(w, "Client disconnected", 499)\n\t\t}\n\t})\n\t// In production: http.ListenAndServe(":8080", nil)\n}'),
            md("## 🎯 Key Takeaways\n\n1. `http.NewRequestWithContext(ctx, ...)` — context-aware HTTP client\n2. `r.Context()` — access request context in HTTP handler\n3. Context is cancelled when client disconnects\n4. Always pass context through HTTP client calls\n\n---"),
        ]),
        ("graceful-shutdown", "Graceful Shutdown", [
            md("# 🐹 Day 46: Graceful Shutdown\n\nStopping servers cleanly.\n\n---"),
            code('package main\n\nimport (\n\t"context"\n\t"fmt"\n\t"net/http"\n\t"os"\n\t"os/signal"\n\t"syscall"\n\t"time"\n)\n\nfunc main() {\n\tsrv := &http.Server{\n\t\tAddr: ":8080",\n\t\tHandler: http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\t\tfmt.Fprintln(w, "Hello, Gopher!")\n\t\t}),\n\t}\n\n\t// Start server in goroutine\n\tgo func() {\n\t\tif err := srv.ListenAndServe(); err != http.ErrServerClosed {\n\t\t\tfmt.Println("Server error:", err)\n\t\t}\n\t}()\n\tfmt.Println("Server started on :8080")\n\n\t// Wait for interrupt signal\n\tquit := make(chan os.Signal, 1)\n\tsignal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)\n\t<-quit\n\tfmt.Println("\\nShutting down...")\n\n\t// Graceful shutdown: 5 second timeout\n\tctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)\n\tdefer cancel()\n\n\tif err := srv.Shutdown(ctx); err != nil {\n\t\tfmt.Println("Forced shutdown:", err)\n\t}\n\tfmt.Println("Server stopped.")\n}'),
            md("## 🎯 Key Takeaways\n\n1. `signal.Notify(ch, syscall.SIGINT, syscall.SIGTERM)` — catch OS signals\n2. `server.Shutdown(ctx)` — graceful shutdown with deadline\n3. Pattern: run server in goroutine, block on signal, shutdown with context\n4. `http.ErrServerClosed` = expected error when server shut down\n\n---"),
        ]),
        ("context-best-practices", "Context Best Practices", [
            md("# 🐹 Day 47: Context Best Practices & Anti-patterns\n\n---"),
            code('package main\n\nimport (\n\t"context"\n\t"fmt"\n)\n\n// DO: Pass context as first argument\nfunc goodFunction(ctx context.Context, name string) error {\n\tif ctx.Err() != nil {\n\t\treturn ctx.Err()\n\t}\n\tfmt.Println("Hello,", name)\n\treturn nil\n}\n\n// DON\'T: Store context in struct (for most cases)\n// type BadService struct { ctx context.Context }  // anti-pattern\n\n// DO: Use context for cancellation, not for data\n// DON\'T: Use context.WithValue for every parameter\n\nfunc main() {\n\tctx := context.Background()\n\n\t// DO: Create contexts at the right level\n\tctx, cancel := context.WithTimeout(ctx, 0) // immediate timeout\n\tdefer cancel()\n\n\terr := goodFunction(ctx, "Gopher")\n\tif err != nil {\n\t\tfmt.Println("Context cancelled:", err)\n\t}\n\n\t// DO: Check ctx.Done() in loops\n\tctx2, cancel2 := context.WithCancel(context.Background())\n\tdefer cancel2()\n\tcancel2() // cancel immediately\n\n\tif ctx2.Err() != nil {\n\t\tfmt.Println("Context error:", ctx2.Err())\n\t}\n}'),
            md("## Context Guidelines\n\n**DO:**\n- Pass ctx as first parameter to functions\n- Check `ctx.Err()` or `ctx.Done()` in long-running loops\n- Always `defer cancel()` after `WithCancel/Timeout/Deadline`\n- Use ctx for cancellation, deadlines, tracing, auth tokens\n\n**DON'T:**\n- Store Context in a struct field (for request-scoped contexts)\n- Use `context.WithValue` for optional parameters\n- Use `context.Background()` deep in a call chain (should be passed in)\n- Ignore ctx.Err() return value\n\n---"),
        ]),
        ("error-wrapping", "Error Wrapping & Patterns", [
            md("# 🐹 Day 48: Error Wrapping & Advanced Error Patterns\n\n---"),
            code('package main\n\nimport (\n\t"errors"\n\t"fmt"\n)\n\n// Multi-error\ntype MultiError struct {\n\tErrs []error\n}\n\nfunc (m *MultiError) Error() string {\n\tif len(m.Errs) == 0 {\n\t\treturn "no errors"\n\t}\n\ts := fmt.Sprintf("%d errors occurred:", len(m.Errs))\n\tfor _, e := range m.Errs {\n\t\ts += "\\n  - " + e.Error()\n\t}\n\treturn s\n}\n\nfunc (m *MultiError) Unwrap() []error {\n\treturn m.Errs\n}\n\nfunc validate(name string, age int, email string) error {\n\tvar errs []error\n\tif name == "" {\n\t\terrs = append(errs, errors.New("name is required"))\n\t}\n\tif age < 0 || age > 150 {\n\t\terrs = append(errs, fmt.Errorf("invalid age: %d", age))\n\t}\n\tif email == "" {\n\t\terrs = append(errs, errors.New("email is required"))\n\t}\n\tif len(errs) > 0 {\n\t\treturn &MultiError{Errs: errs}\n\t}\n\treturn nil\n}\n\nfunc main() {\n\terr := validate("", -5, "")\n\tif err != nil {\n\t\tfmt.Println(err)\n\t\tvar me *MultiError\n\t\tif errors.As(err, &me) {\n\t\t\tfmt.Printf("Found %d errors\\n", len(me.Errs))\n\t\t}\n\t}\n}'),
            md("## 🎯 Key Takeaways\n\n1. Multi-error: collect all errors, return at once (great for validation)\n2. `Unwrap() []error` = Go 1.20 unwrapping multiple errors\n3. Sentinel errors for expected conditions; typed errors for actionable ones\n4. Wrap errors with context; unwrap with `errors.Is`/`errors.As`\n\n---"),
        ]),
        ("mini-project-robust-cli", "Mini-Project: Robust CLI", [
            md("# 🐹 Day 49: Mini-Project — Robust CLI Tool\n\nA well-structured CLI with context and error handling.\n\n---"),
            code('package main\n\nimport (\n\t"context"\n\t"flag"\n\t"fmt"\n\t"os"\n\t"os/signal"\n\t"syscall"\n)\n\ntype Config struct {\n\tVerbose bool\n\tTimeout int\n\tOutput  string\n}\n\nfunc run(ctx context.Context, cfg Config, args []string) error {\n\tif cfg.Verbose {\n\t\tfmt.Fprintf(os.Stderr, "Verbose mode enabled\\n")\n\t\tfmt.Fprintf(os.Stderr, "Args: %v\\n", args)\n\t}\n\n\t// Simulate work that respects context\n\tfor i, arg := range args {\n\t\tselect {\n\t\tcase <-ctx.Done():\n\t\t\treturn fmt.Errorf("cancelled after %d args: %w", i, ctx.Err())\n\t\tdefault:\n\t\t}\n\t\tfmt.Printf("Processing: %s\\n", arg)\n\t}\n\treturn nil\n}\n\nfunc main() {\n\tvar cfg Config\n\tflag.BoolVar(&cfg.Verbose, "v", false, "verbose output")\n\tflag.IntVar(&cfg.Timeout, "timeout", 30, "timeout in seconds")\n\tflag.StringVar(&cfg.Output, "output", "stdout", "output destination")\n\tflag.Parse()\n\n\tctx, stop := signal.NotifyContext(context.Background(),\n\t\tsyscall.SIGINT, syscall.SIGTERM)\n\tdefer stop()\n\n\tif err := run(ctx, cfg, flag.Args()); err != nil {\n\t\tfmt.Fprintf(os.Stderr, "Error: %v\\n", err)\n\t\tos.Exit(1)\n\t}\n}'),
            md("## 🎯 Month 2 Checkpoint\n\n- [ ] Deep understanding of goroutines and channels\n- [ ] Can use sync.Mutex, WaitGroup, Once correctly\n- [ ] Understand atomic operations\n- [ ] Can propagate cancellation with context\n- [ ] Can build context-aware HTTP clients/servers\n- [ ] Implement graceful shutdown\n\n---"),
        ]),
    ]

    for day_idx, (slug, title, cells) in enumerate(context_topics):
        day_num = f"day-{day_idx+1:02d}"
        path = os.path.join(BASE, "month-02-concurrency", "week-03", f"{day_num}-{slug}.ipynb")
        save(path, nb(cells))

    # Weeks 4 (error handling) - abbreviated
    week4_stubs = [
        "error-wrapping-fmt", "errors-is-as", "custom-errors",
        "sentinel-errors", "panic-recover-patterns", "error-handling-patterns",
        "mini-project-robust-error-handling"
    ]
    for i, slug in enumerate(week4_stubs):
        path = os.path.join(BASE, "month-02-concurrency", "week-04", f"day-{i+1:02d}-{slug}.ipynb")
        save(path, nb([
            md(f"# 🐹 {slug.replace('-', ' ').title()}\n\nSee Month 2 Week 4 resources for detailed content on error handling patterns in Go.\n\n---"),
            code(f'package main\n\nimport "fmt"\n\nfunc main() {{\n\tfmt.Println("Topic: {slug}")\n\t// Add your Go code here\n}}'),
            md("## 🏋️ Exercise\n\n// YOUR CODE HERE"),
        ]))

generate_month2()
print("✅ Month 2 complete!")

# ─────────────────────────────────────────────────────────────────────────────
# Generate stub notebooks for months 3-6
# ─────────────────────────────────────────────────────────────────────────────

MONTH_TOPICS = {
    "month-03-intermediate": {
        "week-01": [
            ("closures", "Closures & Captured Variables"),
            ("function-types", "Function Types & Higher-Order Functions"),
            ("generics-intro", "Generics — Type Parameters & Constraints"),
            ("generic-functions", "Generic Functions & Interface Constraints"),
            ("generic-data-structures", "Generic Data Structures"),
            ("type-inference-generics", "Type Inference in Generics"),
            ("mini-project-functional-pipeline", "Mini-Project: Functional Pipeline"),
        ],
        "week-02": [
            ("unit-testing", "Unit Testing with the testing Package"),
            ("table-driven-tests", "Table-Driven Tests"),
            ("mocking-test-helpers", "Mocking & Test Helpers"),
            ("integration-tests", "Integration Tests & Test Organization"),
            ("benchmarking", "Benchmarking with testing.B"),
            ("fuzzing", "Fuzzing (Go 1.18+)"),
            ("mini-project-math-library", "Mini-Project: Tested Math Library"),
        ],
        "week-03": [
            ("json-encoding", "JSON Encoding & Decoding"),
            ("json-advanced", "Advanced JSON (Custom Marshalers, Streaming)"),
            ("xml-csv", "XML & CSV Encoding"),
            ("file-io-advanced", "Advanced File I/O (os, bufio, io/fs)"),
            ("temp-files-walking", "Temp Files, Directories & File Walking"),
            ("config-files", "Configuration Files & Formats"),
            ("mini-project-config-manager", "Mini-Project: Config Manager"),
        ],
        "week-04": [
            ("strings-package", "strings Package Deep Dive"),
            ("regexp", "Regular Expressions (regexp Package)"),
            ("unicode-runes", "Unicode & Runes"),
            ("strconv-advanced", "strconv Advanced Conversions"),
            ("fmt-advanced", "fmt Package Deep Dive"),
            ("text-templates", "text/template Package"),
            ("mini-project-report-generator", "Mini-Project: Report Generator"),
        ],
    },
    "month-04-web-networking": {
        "week-01": [
            ("http-basics", "net/http Basics & ListenAndServe"),
            ("handlers-mux", "HTTP Handlers & ServeMux Routing"),
            ("middleware", "Middleware Pattern"),
            ("request-response", "Request & Response Handling"),
            ("html-templates", "HTML Templates with net/http"),
            ("static-files-embed", "Static Files & go:embed"),
            ("mini-project-web-server", "Mini-Project: Web Server"),
        ],
        "week-02": [
            ("rest-api-design", "REST API Design Principles"),
            ("json-api", "Building a JSON API"),
            ("crud-operations", "CRUD Operations"),
            ("auth-jwt", "Authentication & JWT Basics"),
            ("rate-limiting", "Rate Limiting & Middleware"),
            ("api-testing", "API Testing with httptest"),
            ("mini-project-todo-api", "Mini-Project: Todo REST API"),
        ],
        "week-03": [
            ("database-sql", "database/sql Basics"),
            ("sqlite-setup", "Working with SQLite"),
            ("crud-sql", "CRUD Operations with SQL"),
            ("prepared-stmts", "Prepared Statements & Transactions"),
            ("query-optimization", "Query Optimization & Connection Pooling"),
            ("gorm-intro", "ORM Introduction with GORM"),
            ("mini-project-user-db", "Mini-Project: User Database"),
        ],
        "week-04": [
            ("protobuf-basics", "Protocol Buffers Basics"),
            ("grpc-server", "gRPC Server"),
            ("grpc-client", "gRPC Client"),
            ("streaming-rpc", "Streaming RPCs"),
            ("grpc-error-handling", "Error Handling in gRPC"),
            ("grpc-vs-rest", "gRPC vs REST Comparison"),
            ("mini-project-grpc-service", "Mini-Project: gRPC Service"),
        ],
    },
    "month-05-systems": {
        "week-01": [
            ("flag-cli", "flag Package & CLI Basics"),
            ("cobra-subcommands", "Cobra & Subcommands"),
            ("viper-config", "Viper for Configuration"),
            ("env-vars", "Environment Variables & dotenv"),
            ("config-formats", "Config File Formats (YAML, TOML, JSON)"),
            ("shell-completions", "Shell Completions"),
            ("mini-project-dev-tool", "Mini-Project: Dev Tool CLI"),
        ],
        "week-02": [
            ("reflection-basics", "Reflection Basics (reflect Package)"),
            ("reflection-advanced", "Advanced Reflection: Type, Value, Kind"),
            ("go-generate", "go generate & Code Generation"),
            ("stringer-enums", "go:generate, stringer, Enums"),
            ("template-generation", "text/template for Code Generation"),
            ("build-tags", "Build Tags & Conditional Compilation"),
            ("mini-project-code-generator", "Mini-Project: Code Generator"),
        ],
        "week-03": [
            ("pprof-cpu", "pprof: CPU Profiling"),
            ("pprof-memory", "pprof: Memory Profiling"),
            ("benchmarking-advanced", "Advanced Benchmarking (testing.B)"),
            ("escape-analysis", "Escape Analysis & Heap vs Stack"),
            ("memory-optimization", "Memory Optimization Techniques"),
            ("execution-tracer", "Go Execution Tracer"),
            ("mini-project-perf-optimizer", "Mini-Project: Performance Optimizer"),
        ],
        "week-04": [
            ("cgo-basics", "CGo: Calling C from Go"),
            ("cgo-advanced", "CGo: Calling Go from C"),
            ("unsafe-package", "The unsafe Package"),
            ("cross-compilation", "Cross-Compilation & Build Flags"),
            ("embed-package", "go:embed Package"),
            ("plugin-system", "Go Plugin System"),
            ("mini-project-native-binding", "Mini-Project: Native Binding"),
        ],
    },
    "month-06-capstone": {
        "week-01": [
            ("capstone-design", "Capstone Project Design"),
            ("clean-architecture", "Clean Architecture in Go"),
            ("dependency-injection", "Dependency Injection"),
            ("domain-driven-design", "Domain-Driven Design"),
            ("core-models", "Core Domain Models"),
            ("core-logic-part1", "Core Logic Implementation (Part 1)"),
            ("core-logic-part2", "Core Logic Implementation (Part 2)"),
        ],
        "week-02": [
            ("event-driven", "Event-Driven Architecture"),
            ("worker-pool-pattern", "Worker Pool Pattern"),
            ("pubsub-pattern", "Pub/Sub Pattern"),
            ("circuit-breaker", "Circuit Breaker Pattern"),
            ("testing-capstone", "Testing the Capstone Project"),
            ("cli-interface", "CLI Interface"),
            ("performance-tuning", "Performance Tuning"),
        ],
        "week-03": [
            ("godoc-documentation", "godoc & Documentation"),
            ("publishing-modules", "Publishing Go Modules"),
            ("open-source-finding", "Finding Open Source Projects"),
            ("open-source-contributing", "Contributing to Open Source"),
            ("code-review", "Code Review Practices"),
            ("blog-post", "Writing a Blog Post"),
            ("v1-release", "v1.0 Release"),
        ],
        "week-04": [
            ("wasm-go", "WebAssembly with Go"),
            ("generics-advanced", "Advanced Generics Patterns"),
            ("advanced-type-tricks", "Advanced Type System Tricks"),
            ("functional-options", "Functional Options Pattern"),
            ("project-review", "Project Review & Retrospective"),
            ("key-learnings", "Key Learnings & Next Steps"),
            ("graduation", "Graduation & Celebration 🎓"),
        ],
    },
}

for month_dir, weeks in MONTH_TOPICS.items():
    for week_dir, topics in weeks.items():
        for i, (slug, title) in enumerate(topics):
            day_num = f"day-{i+1:02d}"
            path = os.path.join(BASE, month_dir, week_dir, f"{day_num}-{slug}.ipynb")
            cells = [
                md(f"# 🐹 {title}\n\n---\n\n**Month:** {month_dir.replace('-', ' ').title()}  \n**Week:** {week_dir}  \n**Day:** {day_num}\n\n---"),
                md(f"## Overview\n\nThis notebook covers **{title}** in Go."),
                code(f'package main\n\nimport "fmt"\n\nfunc main() {{\n\tfmt.Println("🐹 Topic: {title}")\n}}'),
                md("## Key Concepts\n\n*Add detailed explanations here*"),
                code('package main\n\nimport "fmt"\n\n// Example code\nfunc main() {\n\t// Demonstration\n\tfmt.Println("Example")\n}'),
                md("## Practice Examples"),
                code('package main\n\nimport "fmt"\n\nfunc main() {\n\t// More examples\n\tfmt.Println("Practice")\n}'),
                md("## 🏋️ Exercises"),
                code('// Exercise 1: YOUR CODE HERE\n\npackage main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("Exercise 1")\n}'),
                md("## 🎯 Key Takeaways\n\n1. *Key point 1*\n2. *Key point 2*\n3. *Key point 3*\n\n---"),
            ]
            save(path, nb(cells))

print("\n✅ All lesson notebooks generated!")
print(f"\nTotal structure created in: {BASE}")
