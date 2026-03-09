# 🐹 Learn Go from Scratch — 6-Month Mastery Plan

A comprehensive 6-month curriculum to learn Go from scratch, featuring **interactive Jupyter notebooks** for every lesson, hands-on mini-projects each week, and a companion **[quiz website with 1000 MCQ interview questions](https://williampepple1.github.io/learn-golang-from-scratch/)** to test your knowledge.

> **Start Date:** March 9, 2026  
> **End Date:** September 8, 2026  
> **Commitment:** Daily commits to GitHub  
> **Goal:** Go from zero to confident, production-ready Go developer

---

## ✨ Highlights

- 📅 **6 months** of structured, day-by-day learning (168 notebook lessons)
- 📓 **Interactive Jupyter Notebooks** using the [gonb Go kernel](https://github.com/janpfeifer/gonb) — run Go code inline
- 📝 **500 hands-on exercises** — write code and test your understanding
- 🛠️ **24 mini-projects** including a CLI calculator, concurrent web crawler, REST API, and a gRPC service
- 🎯 **[1000 MCQ Quiz Website](https://williampepple1.github.io/learn-golang-from-scratch/)** — pick 10, 20, 30, 50, or 100 random questions per topic, with instant feedback, scoring, and dark/light theme
- 📖 **15 interactive concept guides** rendered on the website — learn Go's building blocks from variables to performance profiling
- 🧪 Topics span from "Hello, World!" to goroutines, generics, gRPC, CGo, and WebAssembly

---

## 📋 Table of Contents

- [Highlights](#-highlights)
- [Philosophy](#-philosophy)
- [How to Use This Plan](#-how-to-use-this-plan)
- [Month 1 — Foundations](#-month-1--foundations-march-9--april-8)
- [Month 2 — Concurrency & Core Concepts](#-month-2--concurrency--core-concepts-april-9--may-8)
- [Month 3 — Intermediate Go](#-month-3--intermediate-go-may-9--june-8)
- [Month 4 — Web, Networking & Databases](#-month-4--web-networking--databases-june-9--july-8)
- [Month 5 — Systems & Advanced Topics](#-month-5--systems--advanced-topics-july-9--august-8)
- [Month 6 — Capstone & Mastery](#-month-6--capstone--mastery-august-9--september-8)
- [1000 Interview Questions Quiz](#-1000-interview-questions-quiz)
- [500 Hands-On Exercises](#-500-hands-on-exercises)
- [Daily Commit Strategy](#-daily-commit-strategy)
- [Recommended Resources](#-recommended-resources)
- [Progress Tracker](#-progress-tracker)

---

## 🧠 Philosophy

1. **Learn by building.** Every concept is paired with a hands-on project.
2. **Commit daily.** Even a single-line comment or docs update counts — consistency beats intensity.
3. **Read the error.** Go's compiler errors are clear and helpful — use them.
4. **Review and refactor.** Revisiting old code with new knowledge is one of the most powerful learning tools.
5. **Embrace simplicity.** Go is designed to be simple — resist the urge to over-engineer.

---

## 🗂 How to Use This Plan

Each week has:
- **Topics** to study
- **Exercises** to practice (commit these!)
- **A mini-project** to solidify learning
- **Stretch goals** for when you're ahead of schedule

### Repository Structure

```
learn-golang-from-scratch/
├── README.md                    # This file (your roadmap)
├── build_quiz.py                # Parses .ipynb MCQs → quiz-data.js
├── build_guides.py              # Parses concept guides → guides-data.js
├── generate_lessons.py          # Generator for all 168 lesson notebooks
├── generate_resources.py        # Generator for MCQs, guides, exercises
├── docs/
│   ├── index.html               # Website (Learn + Quiz single-page app)
│   ├── quiz-data.js             # Generated quiz data (1000 questions)
│   └── guides-data.js           # Generated concept guide data (15 guides)
├── month-01-foundations/
│   ├── week-01/
│   │   ├── day-01-hello-go.ipynb
│   │   ├── day-02-variables.ipynb
│   │   ├── ...
│   │   └── day-07-mini-project-calculator.ipynb
│   ├── week-02/
│   ├── week-03/
│   └── week-04/
├── month-02-concurrency/
├── month-03-intermediate/
├── month-04-web-networking/
├── month-05-systems/
├── month-06-capstone/
└── resources/
    ├── exercises/                        # 500 hands-on exercises
    │   ├── exercises-part1-basics-and-syntax.ipynb        # E1–E50
    │   ├── exercises-part2-goroutines-and-channels.ipynb  # E51–E100
    │   ├── exercises-part3-interfaces-and-structs.ipynb   # E101–E150
    │   ├── exercises-part4-error-handling.ipynb           # E151–E200
    │   ├── exercises-part5-collections-and-maps.ipynb     # E201–E250
    │   ├── exercises-part6-io-and-files.ipynb             # E251–E300
    │   ├── exercises-part7-generics-and-closures.ipynb    # E301–E350
    │   ├── exercises-part8-testing.ipynb                  # E351–E400
    │   ├── exercises-part9-concurrency-patterns.ipynb     # E401–E450
    │   └── exercises-part10-advanced-topics.ipynb         # E451–E500
    ├── guides/                           # 15 concept guide notebooks
    │   ├── 01-variables-and-types.ipynb
    │   ├── 02-functions-and-closures.ipynb
    │   ├── ...
    │   └── 15-performance-profiling.ipynb
    ├── go-interview-mcq-part1.ipynb    # Q1–Q100: Basics & Syntax
    ├── go-interview-mcq-part2.ipynb    # Q101–Q200: Data Structures
    ├── go-interview-mcq-part3.ipynb    # Q201–Q300: Goroutines & Channels
    ├── go-interview-mcq-part4.ipynb    # Q301–Q400: Interfaces & Generics
    ├── go-interview-mcq-part5.ipynb    # Q401–Q500: Error Handling & Testing
    ├── go-interview-mcq-part6.ipynb    # Q501–Q600: Standard Library & I/O
    ├── go-interview-mcq-part7.ipynb    # Q601–Q700: Web & Networking
    ├── go-interview-mcq-part8.ipynb    # Q701–Q800: Performance & Profiling
    ├── go-interview-mcq-part9.ipynb    # Q801–Q900: Generics, Reflection & Advanced
    └── go-interview-mcq-part10.ipynb   # Q901–Q1000: Design Patterns & Ecosystem
```

### Environment Setup (gonb Kernel)

To run the `.ipynb` files interactively with Go code, install the **gonb Jupyter Kernel**:

1. **Install Go** from [go.dev/dl](https://go.dev/dl/) (latest stable version).
2. **Install Jupyter:** `pip install jupyter`
3. **Install gonb:**
   ```bash
   go install github.com/janpfeifer/gonb@latest
   go install golang.org/x/tools/cmd/goimports@latest
   go install golang.org/x/tools/cmd/gopls@latest
   gonb --install
   ```
4. **Verify:** `jupyter kernelspec list` (should show `gonb`)
5. **VS Code:** Install the **Go** and **Jupyter** extensions.

---

## 🟢 Month 1 — Foundations (March 9 – April 8)

> **Goal:** Get comfortable with Go syntax, tooling, and basic programming concepts.

### Week 1: Hello, Go! (Mar 9 – Mar 15)

| Day | File | Topic | Exercise / Commit |
|-----|------|-------|-------------------|
| 1 | `day-01-hello-go.ipynb` | Install Go, VS Code + Go extension, `go run`/`go build`, `fmt.Println` | Print name, age, learning goal with format verbs |
| 2 | `day-02-variables.ipynb` | `var`, `:=`, zero values, multiple assignment, `const`, `iota` | Demonstrate all declaration styles and zero values |
| 3 | `day-03-data-types.ipynb` | int/uint sizes, float32/float64, bool, type conversion | Temperature converter (C/F/K), demonstrate type safety |
| 4 | `day-04-strings.ipynb` | `string`, runes, `strings` package, `strings.Builder`, `strconv` | Palindrome checker, word frequency counter |
| 5 | `day-05-arrays-slices.ipynb` | Arrays (value type), slices (reference type), `make`, `append`, `copy` | Implement stack, filter function, reverse in-place |
| 6 | `day-06-functions.ipynb` | Parameters, multiple returns, variadic, functions as values, closures, `defer` | Higher-order functions, timing decorator |
| 7 | `day-07-mini-project-calculator.ipynb` | **Mini-project:** CLI calculator with +, -, *, / | Full calculator with error handling and REPL loop |

### Week 2: Control Flow, Maps & Structs (Mar 16 – Mar 22)

| Day | File | Topic | Exercise / Commit |
|-----|------|-------|-------------------|
| 1 | `day-01-control-flow.ipynb` | `if`/`else`, `if` with init statement, idiomatic error check | FizzBuzz, season classifier |
| 2 | `day-02-loops.ipynb` | `for` (all styles), `range`, `break`/`continue`, labels | Multiplication table, prime sieve |
| 3 | `day-03-maps.ipynb` | Map CRUD, ok idiom, `delete`, sorted iteration | Word frequency counter, phone book |
| 4 | `day-04-structs.ipynb` | Struct definition, initialization, embedding, anonymous structs | Rectangle, Student, Employee structs |
| 5 | `day-05-methods.ipynb` | Value receivers, pointer receivers, method sets | BankAccount, Temperature type |
| 6 | `day-06-pointers.ipynb` | `&`, `*`, `new`, nil pointer safety | Swap, linked list node |
| 7 | `day-07-mini-project-contact-book.ipynb` | **Mini-project:** Contact book (map + struct) | Full CRUD: add, find, delete, list contacts |

### Week 3: Interfaces, Goroutines & Error Handling (Mar 23 – Mar 29)

| Day | File | Topic | Exercise / Commit |
|-----|------|-------|-------------------|
| 1 | `day-01-interfaces.ipynb` | Defining interfaces, implicit satisfaction, `fmt.Stringer` | Shape interface, Animal interface |
| 2 | `day-02-type-assertions.ipynb` | Type assertions, type switches, `any` | Dynamic dispatcher, JSON-like type handler |
| 3 | `day-03-goroutines.ipynb` | `go` keyword, goroutine lifecycle, `sync.WaitGroup` basics | Concurrent sum, parallel "hello" |
| 4 | `day-04-channels.ipynb` | Unbuffered/buffered channels, `range`, `close`, select | Producer-consumer, timeout pattern |
| 5 | `day-05-defer-panic-recover.ipynb` | `defer` LIFO, `panic`, `recover`, safe wrapper | Safe div, defer for resource cleanup |
| 6 | `day-06-error-handling.ipynb` | `error` interface, `errors.New`, `fmt.Errorf`, custom errors | Validation error, sentinel errors |
| 7 | `day-07-mini-project-bank-account.ipynb` | **Mini-project:** Thread-safe bank account | Deposit, withdraw, balance with mutex |

### Week 4: Packages, Modules & Standard Library (Mar 30 – Apr 5)

| Day | File | Topic | Exercise / Commit |
|-----|------|-------|-------------------|
| 1 | `day-01-packages.ipynb` | Package declaration, exported/unexported, `math`, `sort`, `rand` | Utility package with math functions |
| 2 | `day-02-modules.ipynb` | `go mod init`, `go get`, `go mod tidy`, `go.sum` | Initialize module, add a dependency |
| 3 | `day-03-error-patterns.ipynb` | `%w` wrapping, `errors.Is`, `errors.As`, error chains | File processing with proper error context |
| 4 | `day-04-stdlib-tour.ipynb` | `os`, `time`, `filepath`, `runtime`, env vars | System info CLI |
| 5 | `day-05-file-io.ipynb` | `os.ReadFile`, `os.WriteFile`, `bufio.Scanner`, `defer f.Close()` | Line counter, file copier |
| 6 | `day-06-cli-args.ipynb` | `os.Args`, `flag` package | Multi-flag CLI tool |
| 7 | `day-07-mini-project-word-counter.ipynb` | **Mini-project:** `wc`-like CLI tool | Count lines, words, bytes from files or stdin |

### 🏆 Month 1 Checkpoint
- [ ] Can write, compile, and structure Go programs
- [ ] Comfortable with variables, types, and zero values
- [ ] Know slices and maps inside out
- [ ] Can use interfaces and embedding
- [ ] Understand goroutines and channels at a basic level
- [ ] Handle errors idiomatically
- [ ] Can build a working CLI tool

---

## 🔵 Month 2 — Concurrency & Core Concepts (April 9 – May 8)

> **Goal:** Master Go's concurrency model, context propagation, and advanced error handling.

### Week 5: Goroutines Deep Dive (Apr 6 – Apr 12)

| Day | Topic | File | Exercise / Commit |
|-----|-------|------|-------------------|
| 1 | Go scheduler, GOMAXPROCS, goroutine lifecycle | `day-01-goroutines-deep-dive.ipynb` | Check goroutine count with runtime.NumGoroutine |
| 2 | Directional channels, nil channels, patterns | `day-02-channels-deep-dive.ipynb` | Implement done-channel cancellation |
| 3 | Select, timeout, default case | `day-03-select-timeout.ipynb` | Multi-channel selector, timeout fetcher |
| 4 | Fan-out, fan-in patterns | `day-04-fan-out-fan-in.ipynb` | Distribute work across N workers |
| 5 | Worker pool | `day-05-worker-pool.ipynb` | Process 20 jobs with 5 workers |
| 6 | Pipeline with cancellation | `day-06-pipeline-cancellation.ipynb` | Stage-by-stage pipeline with done channel |
| 7 | **Mini-project:** Concurrent web crawler | `day-07-mini-project-web-crawler.ipynb` | BFS crawler with deduplication |

### Week 6: Sync Primitives (Apr 13 – Apr 19)

| Day | Topic | File | Exercise / Commit |
|-----|-------|------|-------------------|
| 1 | `sync.Mutex`, `sync.RWMutex` | `day-01-sync-mutex.ipynb` | Thread-safe map with RWMutex |
| 2 | `sync.WaitGroup`, `sync.Once`, `sync.Map` | `day-02-sync-waitgroup-once.ipynb` | Singleton pattern with Once |
| 3 | `sync/atomic` operations | `day-03-atomic-operations.ipynb` | Lock-free counter, atomic.Value |
| 4 | Race conditions, race detector | `day-04-race-detector.ipynb` | Reproduce and fix a data race |
| 5 | Semaphore, concurrency patterns | `day-05-concurrent-patterns.ipynb` | Bounded concurrency with semaphore |
| 6 | Rate limiter, pub/sub | `day-06-concurrent-patterns-2.ipynb` | Token bucket rate limiter |
| 7 | **Mini-project:** Concurrent in-memory cache | `day-07-mini-project-concurrent-cache.ipynb` | TTL cache with background cleanup |

### Week 7: Context Package (Apr 20 – Apr 26)

| Day | Topic | File | Exercise / Commit |
|-----|-------|------|-------------------|
| 1 | `context.WithCancel`, `WithTimeout`, `WithDeadline` | `day-01-context-basics.ipynb` | Cancellable worker, deadline race |
| 2 | Context values, key types | `day-02-context-values.ipynb` | Request ID and user ID propagation |
| 3 | HTTP + context, `r.Context()` | `day-03-http-context.ipynb` | Client disconnect detection |
| 4 | Timeouts in practice | `day-04-graceful-shutdown.ipynb` | Graceful HTTP server shutdown |
| 5 | Graceful shutdown | `day-05-context-best-practices.ipynb` | signal.NotifyContext usage |
| 6 | Context best practices & anti-patterns | `day-06-error-wrapping.ipynb` | Error wrapping with context |
| 7 | **Mini-project:** Task manager | `day-07-mini-project-robust-cli.ipynb` | Context-aware CLI with cancellation |

### Week 8: Advanced Error Handling (Apr 27 – May 3)

| Day | Topic | File | Exercise / Commit |
|-----|-------|------|-------------------|
| 1 | `fmt.Errorf %w`, `errors.Unwrap` | `day-01-error-wrapping-fmt.ipynb` | Deep error chain analysis |
| 2 | `errors.Is` and `errors.As` | `day-02-errors-is-as.ipynb` | Extract specific errors from chains |
| 3 | Custom error types | `day-03-custom-errors.ipynb` | Domain-specific error hierarchy |
| 4 | Sentinel errors | `day-04-sentinel-errors.ipynb` | Package-level error variables |
| 5 | `panic` and `recover` patterns | `day-05-panic-recover-patterns.ipynb` | Safe wrappers, must-helpers |
| 6 | Error handling patterns | `day-06-error-handling-patterns.ipynb` | Multi-error, retry, fallback |
| 7 | **Mini-project:** Robust error handling | `day-07-mini-project-robust-error-handling.ipynb` | CLI with full error context |

### 🏆 Month 2 Checkpoint
- [ ] Deep understanding of goroutines and channels
- [ ] Can use sync.Mutex, WaitGroup, Once correctly
- [ ] Understand atomic operations and race detector
- [ ] Can propagate cancellation with context
- [ ] Can build context-aware HTTP clients/servers
- [ ] Implement graceful shutdown correctly

---

## 🟡 Month 3 — Intermediate Go (May 9 – June 8)

> **Goal:** Level up with closures, generics, testing, JSON, and idiomatic patterns.

### Week 9: Closures, Generics & Functional Patterns (May 4 – May 10)

| Day | Topic | File | Exercise / Commit |
|-----|-------|------|-------------------|
| 1 | Closures: capturing, factories | `day-01-closures.ipynb` | Counter factory, memoize |
| 2 | Function types, higher-order functions | `day-02-function-types.ipynb` | Map, Filter, Reduce |
| 3 | Generics intro: type parameters, `any` | `day-03-generics-intro.ipynb` | Generic Min/Max/Contains |
| 4 | Type constraints: `comparable`, `~T`, union | `day-04-generic-functions.ipynb` | Ordered constraint functions |
| 5 | Generic data structures | `day-05-generic-data-structures.ipynb` | Generic Stack[T], Queue[T] |
| 6 | Type inference in generics | `day-06-type-inference-generics.ipynb` | Inferred type parameters |
| 7 | **Mini-project:** Functional pipeline | `day-07-mini-project-functional-pipeline.ipynb` | Generic Map/Filter/Reduce pipeline |

### Week 10: Testing & Benchmarking (May 11 – May 17)

| Day | Topic | File | Exercise / Commit |
|-----|-------|------|-------------------|
| 1 | Unit tests: `testing.T`, `t.Errorf`, `t.Fatalf` | `day-01-unit-testing.ipynb` | Tests for previous projects |
| 2 | Table-driven tests | `day-02-table-driven-tests.ipynb` | Test all edge cases systematically |
| 3 | Mocking with interfaces | `day-03-mocking-test-helpers.ipynb` | Mock external dependencies |
| 4 | Integration tests, `httptest` | `day-04-integration-tests.ipynb` | Test HTTP handlers with httptest |
| 5 | Benchmarking with `testing.B` | `day-05-benchmarking.ipynb` | Compare string concat methods |
| 6 | Fuzzing (Go 1.18+) | `day-06-fuzzing.ipynb` | Fuzz test a parser |
| 7 | **Mini-project:** Tested math library | `day-07-mini-project-math-library.ipynb` | 100% coverage, benchmarks, fuzz |

### Week 11: JSON, I/O & Configuration (May 18 – May 24)

| Day | Topic | File | Exercise / Commit |
|-----|-------|------|-------------------|
| 1 | `encoding/json`: Marshal, Unmarshal, struct tags | `day-01-json-encoding.ipynb` | JSON API response types |
| 2 | Custom JSON marshalers, streaming | `day-02-json-advanced.ipynb` | Large JSON streaming decoder |
| 3 | XML, CSV encoding | `day-03-xml-csv.ipynb` | Report generator in multiple formats |
| 4 | Advanced file I/O: `io/fs`, directory walking | `day-04-file-io-advanced.ipynb` | Recursive file finder |
| 5 | Temp files, `os.MkdirTemp` | `day-05-temp-files-walking.ipynb` | Atomic file write pattern |
| 6 | Config formats: YAML, TOML, JSON | `day-06-config-files.ipynb` | Multi-format config loader |
| 7 | **Mini-project:** Config manager | `day-07-mini-project-config-manager.ipynb` | CLI tool with layered config |

### Week 12: Strings, Regex & Templates (May 25 – May 31)

| Day | Topic | File | Exercise / Commit |
|-----|-------|------|-------------------|
| 1 | `strings` package deep dive | `day-01-strings-package.ipynb` | Text processor with all string ops |
| 2 | Regular expressions (`regexp`) | `day-02-regexp.ipynb` | Email validator, log parser |
| 3 | Unicode & runes | `day-03-unicode-runes.ipynb` | Proper Unicode string reversal |
| 4 | `strconv` conversions | `day-04-strconv-advanced.ipynb` | Safe numeric parser |
| 5 | `fmt` package deep dive | `day-05-fmt-advanced.ipynb` | Custom formatters |
| 6 | `text/template` | `day-06-text-templates.ipynb` | Dynamic report template |
| 7 | **Mini-project:** Report generator | `day-07-mini-project-report-generator.ipynb` | Multi-format report tool |

### 🏆 Month 3 Checkpoint
- [ ] Closures and generics feel natural
- [ ] Write thorough tests for all code
- [ ] Comfortable with JSON and file I/O
- [ ] Can use text/template for code/report generation

---

## 🟣 Month 4 — Web, Networking & Databases (June 9 – July 8)

> **Goal:** Build networked and web applications with Go's standard library.

### Week 13: HTTP Servers (Jun 1 – Jun 7)

| Day | Topic | File | Exercise / Commit |
|-----|-------|------|-------------------|
| 1 | `net/http` basics, `ListenAndServe` | `day-01-http-basics.ipynb` | Simple "Hello" server |
| 2 | Handlers, `ServeMux`, pattern matching | `day-02-handlers-mux.ipynb` | Multi-route server |
| 3 | Middleware: logging, auth, timing | `day-03-middleware.ipynb` | Middleware chain |
| 4 | Request/response: headers, query params, body | `day-04-request-response.ipynb` | Echo server |
| 5 | HTML templates with `html/template` | `day-05-html-templates.ipynb` | Dynamic HTML page |
| 6 | Static files, `//go:embed` | `day-06-static-files-embed.ipynb` | Embed assets in binary |
| 7 | **Mini-project:** Web server | `day-07-mini-project-web-server.ipynb` | Full server with routes, middleware, templates |

### Week 14: REST APIs (Jun 8 – Jun 14)

| Day | Topic | File | Exercise / Commit |
|-----|-------|------|-------------------|
| 1 | REST principles, API design | `day-01-rest-api-design.ipynb` | Design a resource API |
| 2 | JSON API with encoding/json | `day-02-json-api.ipynb` | Typed request/response |
| 3 | CRUD operations | `day-03-crud-operations.ipynb` | In-memory CRUD store |
| 4 | Authentication (JWT basics) | `day-04-auth-jwt.ipynb` | JWT middleware |
| 5 | Rate limiting | `day-05-rate-limiting.ipynb` | Token bucket per IP |
| 6 | API testing with `httptest` | `day-06-api-testing.ipynb` | Full API test suite |
| 7 | **Mini-project:** Todo REST API | `day-07-mini-project-todo-api.ipynb` | Full CRUD JSON API |

### Week 15: Databases (Jun 15 – Jun 21)

| Day | Topic | File | Exercise / Commit |
|-----|-------|------|-------------------|
| 1 | `database/sql` basics | `day-01-database-sql.ipynb` | Connect and query |
| 2 | SQLite with `modernc.org/sqlite` | `day-02-sqlite-setup.ipynb` | Schema creation |
| 3 | CRUD with SQL | `day-03-crud-sql.ipynb` | Users table CRUD |
| 4 | Prepared statements, transactions | `day-04-prepared-stmts.ipynb` | Safe bulk insert |
| 5 | Connection pooling, query optimization | `day-05-query-optimization.ipynb` | Pool configuration |
| 6 | GORM introduction | `day-06-gorm-intro.ipynb` | ORM vs raw SQL |
| 7 | **Mini-project:** User database | `day-07-mini-project-user-db.ipynb` | Full CRUD with SQLite |

### Week 16: gRPC & Protocol Buffers (Jun 22 – Jun 28)

| Day | Topic | File | Exercise / Commit |
|-----|-------|------|-------------------|
| 1 | Protocol Buffers basics | `day-01-protobuf-basics.ipynb` | Define .proto schema |
| 2 | gRPC server | `day-02-grpc-server.ipynb` | Implement service |
| 3 | gRPC client | `day-03-grpc-client.ipynb` | Connect and call |
| 4 | Streaming RPCs | `day-04-streaming-rpc.ipynb` | Server/client streaming |
| 5 | Error handling in gRPC | `day-05-grpc-error-handling.ipynb` | Status codes |
| 6 | gRPC vs REST | `day-06-grpc-vs-rest.ipynb` | Performance comparison |
| 7 | **Mini-project:** gRPC service | `day-07-mini-project-grpc-service.ipynb` | Calculator gRPC service |

### 🏆 Month 4 Checkpoint
- [ ] Can build HTTP servers and REST APIs
- [ ] Comfortable with JSON request/response handling
- [ ] Can work with databases (SQL + GORM)
- [ ] Understand gRPC and Protocol Buffers

---

## 🟠 Month 5 — Systems & Advanced Topics (July 9 – August 8)

> **Goal:** Dive into systems-level Go — CLI tools, profiling, reflection, and CGo.

### Week 17: Advanced CLI & Configuration (Jul 1 – Jul 7)

| Day | Topic | File | Exercise / Commit |
|-----|-------|------|-------------------|
| 1 | `flag` package, subcommands | `day-01-flag-cli.ipynb` | Multi-flag tool |
| 2 | Cobra: commands, flags, completions | `day-02-cobra-subcommands.ipynb` | Multi-command CLI |
| 3 | Viper: config files + env vars + flags | `day-03-viper-config.ipynb` | Layered config |
| 4 | Environment variables, `os.Getenv` | `day-04-env-vars.ipynb` | 12-factor config |
| 5 | YAML/TOML/JSON config | `day-05-config-formats.ipynb` | Multi-format reader |
| 6 | Shell completions | `day-06-shell-completions.ipynb` | Bash/zsh completions |
| 7 | **Mini-project:** Dev tool CLI | `day-07-mini-project-dev-tool.ipynb` | Swiss-army knife CLI |

### Week 18: Reflection & Code Generation (Jul 8 – Jul 14)

| Day | Topic | File | Exercise / Commit |
|-----|-------|------|-------------------|
| 1 | `reflect.TypeOf`, `reflect.ValueOf` | `day-01-reflection-basics.ipynb` | Inspect struct fields |
| 2 | Advanced reflection: Kind, methods | `day-02-reflection-advanced.ipynb` | Generic JSON serializer |
| 3 | `go generate` directive | `day-03-go-generate.ipynb` | Generate boilerplate |
| 4 | `stringer` tool for enums | `day-04-stringer-enums.ipynb` | Auto String() for enums |
| 5 | `text/template` for generation | `day-05-template-generation.ipynb` | CRUD code generator |
| 6 | Build tags and conditional compilation | `day-06-build-tags.ipynb` | OS-specific code |
| 7 | **Mini-project:** Code generator | `day-07-mini-project-code-generator.ipynb` | Generate CRUD operations |

### Week 19: Performance & Profiling (Jul 15 – Jul 21)

| Day | Topic | File | Exercise / Commit |
|-----|-------|------|-------------------|
| 1 | CPU profiling with pprof | `day-01-pprof-cpu.ipynb` | Profile a hot function |
| 2 | Memory profiling | `day-02-pprof-memory.ipynb` | Find allocation hot spots |
| 3 | Advanced benchmarking | `day-03-benchmarking-advanced.ipynb` | -benchmem, sub-benchmarks |
| 4 | Escape analysis, stack vs heap | `day-04-escape-analysis.ipynb` | `-gcflags=-m` analysis |
| 5 | Memory optimization | `day-05-memory-optimization.ipynb` | sync.Pool, pre-allocation |
| 6 | Go execution tracer | `day-06-execution-tracer.ipynb` | `go tool trace` |
| 7 | **Mini-project:** Performance optimizer | `day-07-mini-project-perf-optimizer.ipynb` | Profile and optimize a program |

### Week 20: CGo, Unsafe & Advanced Features (Jul 22 – Jul 28)

| Day | Topic | File | Exercise / Commit |
|-----|-------|------|-------------------|
| 1 | CGo basics: calling C from Go | `day-01-cgo-basics.ipynb` | Call C stdlib from Go |
| 2 | CGo: calling Go from C | `day-02-cgo-advanced.ipynb` | Export Go functions |
| 3 | `unsafe` package | `day-03-unsafe-package.ipynb` | Pointer arithmetic |
| 4 | Cross-compilation | `day-04-cross-compilation.ipynb` | Build for multiple targets |
| 5 | `//go:embed` directive | `day-05-embed-package.ipynb` | Embed web assets |
| 6 | Go plugin system | `day-06-plugin-system.ipynb` | Dynamic plugin loading |
| 7 | **Mini-project:** Native binding | `day-07-mini-project-native-binding.ipynb` | Go wrapper for a C library |

### 🏆 Month 5 Checkpoint
- [ ] Can build production CLI tools with Cobra/Viper
- [ ] Understand reflection and code generation
- [ ] Can profile and optimize Go programs
- [ ] Know when and how to use CGo and unsafe

---

## 🔴 Month 6 — Capstone & Mastery (August 9 – September 8)

> **Goal:** Build a production-ready Go application and contribute to the community.

### Week 21: Project Design & Architecture (Aug 3 – Aug 9)

| Day | Topic | File | Exercise / Commit |
|-----|-------|------|-------------------|
| 1 | Capstone project design | `day-01-capstone-design.ipynb` | Architecture decision record |
| 2 | Clean architecture in Go | `day-02-clean-architecture.ipynb` | Layer separation |
| 3 | Dependency injection | `day-03-dependency-injection.ipynb` | Interface-based DI |
| 4 | Domain-driven design basics | `day-04-domain-driven-design.ipynb` | Domain model |
| 5 | Core domain models | `day-05-core-models.ipynb` | Entity definitions |
| 6 | Core logic (Part 1) | `day-06-core-logic-part1.ipynb` | Business rules |
| 7 | Core logic (Part 2) | `day-07-core-logic-part2.ipynb` | Complete domain |

### Week 22: Feature Implementation (Aug 10 – Aug 16)

| Day | Topic | File | Exercise / Commit |
|-----|-------|------|-------------------|
| 1 | Event-driven architecture | `day-01-event-driven.ipynb` | Event bus implementation |
| 2 | Worker pool in production | `day-02-worker-pool-pattern.ipynb` | Distributed job processing |
| 3 | Pub/sub pattern | `day-03-pubsub-pattern.ipynb` | Message broker |
| 4 | Circuit breaker | `day-04-circuit-breaker.ipynb` | Resilient service calls |
| 5 | Testing the capstone | `day-05-testing-capstone.ipynb` | 80%+ coverage |
| 6 | CLI interface | `day-06-cli-interface.ipynb` | Management CLI |
| 7 | Performance tuning | `day-07-performance-tuning.ipynb` | Profiling + optimization |

### Week 23: Documentation & Open Source (Aug 17 – Aug 23)

| Day | Topic | File | Exercise / Commit |
|-----|-------|------|-------------------|
| 1 | godoc, doc comments | `day-01-godoc-documentation.ipynb` | Fully documented package |
| 2 | Publishing Go modules | `day-02-publishing-modules.ipynb` | pkg.go.dev listing |
| 3 | Finding open source projects | `day-03-open-source-finding.ipynb` | Good first issues |
| 4 | Contributing to open source | `day-04-open-source-contributing.ipynb` | First PR |
| 5 | Code review practices | `day-05-code-review.ipynb` | Review checklist |
| 6 | Writing a technical blog post | `day-06-blog-post.ipynb` | Share your journey |
| 7 | v1.0 Release | `day-07-v1-release.ipynb` | Tag, changelog, GitHub release |

### Week 24: Advanced Topics & Graduation (Aug 24 – Sep 8)

| Day | Topic | File | Exercise / Commit |
|-----|-------|------|-------------------|
| 1 | WebAssembly with Go | `day-01-wasm-go.ipynb` | Go → WASM in the browser |
| 2 | Advanced generics patterns | `day-02-generics-advanced.ipynb` | Recursive generics, HKT tricks |
| 3 | Advanced type system | `day-03-advanced-type-tricks.ipynb` | Phantom types, type-state |
| 4 | Functional options pattern | `day-04-functional-options.ipynb` | Production-ready options |
| 5 | Repository review | `day-05-project-review.ipynb` | Full code audit |
| 6 | Key learnings & next steps | `day-06-key-learnings.ipynb` | What you learned |
| 7 | 🎓 Graduation & celebration | `day-07-graduation.ipynb` | You made it! |

### 🏆 Month 6 Checkpoint
- [ ] Built a complete production-ready Go application
- [ ] 80%+ test coverage on all code
- [ ] Can explain Go's design decisions clearly
- [ ] Made at least one open source contribution
- [ ] Published a Go module to pkg.go.dev

---

## 🎯 1000 Interview Questions Quiz

The companion **[quiz website](https://williampepple1.github.io/learn-golang-from-scratch/)** features 1000 Go interview MCQs organized into 10 topics:

| Part | Topic | Questions |
|------|-------|-----------|
| 1 | Basics & Syntax | Q1–Q100 |
| 2 | Slices, Maps & Data Structures | Q101–Q200 |
| 3 | Goroutines, Channels & Concurrency | Q201–Q300 |
| 4 | Interfaces, Types & Generics | Q301–Q400 |
| 5 | Error Handling & Testing | Q401–Q500 |
| 6 | Standard Library & I/O | Q501–Q600 |
| 7 | Web, HTTP & Networking | Q601–Q700 |
| 8 | Performance & Profiling | Q701–Q800 |
| 9 | Generics, Reflection & Advanced | Q801–Q900 |
| 10 | Design Patterns, Architecture & Ecosystem | Q901–Q1000 |

**Quiz features:**
- Choose 10, 20, 30, 50, or 100 questions per session
- Instant feedback with explanations
- Track your score per topic
- Dark and light themes
- Keyboard navigation

---

## 📝 500 Hands-On Exercises

Located in `resources/exercises/`, organized by topic:

| File | Exercises | Focus |
|------|-----------|-------|
| `exercises-part1-basics-and-syntax.ipynb` | E1–E50 | Variables, types, functions, control flow |
| `exercises-part2-goroutines-and-channels.ipynb` | E51–E100 | Goroutines, channels, WaitGroup |
| `exercises-part3-interfaces-and-structs.ipynb` | E101–E150 | Interfaces, structs, embedding |
| `exercises-part4-error-handling.ipynb` | E151–E200 | Errors, wrapping, sentinel, custom types |
| `exercises-part5-collections-and-maps.ipynb` | E201–E250 | Slices, maps, algorithms |
| `exercises-part6-io-and-files.ipynb` | E251–E300 | File I/O, bufio, encoding |
| `exercises-part7-generics-and-closures.ipynb` | E301–E350 | Generics, closures, higher-order functions |
| `exercises-part8-testing.ipynb` | E351–E400 | Tests, benchmarks, fuzzing |
| `exercises-part9-concurrency-patterns.ipynb` | E401–E450 | Worker pool, circuit breaker, context |
| `exercises-part10-advanced-topics.ipynb` | E451–E500 | Reflection, CGo, plugin, advanced patterns |

---

## 📅 Daily Commit Strategy

```
Day 1:  Setup + Hello World commit
Day 2:  Variable exercises
...
Day 7:  Mini-project (biggest commit of the week!)
Day 8:  Refactor previous mini-project with new knowledge
...
```

**Commit message convention:**
```
day-01: Hello Go — fmt verbs and basic output
day-07: Mini-project: CLI calculator with REPL
month-01: Foundations checkpoint — all tests passing
```

**Even on bad days:**
- Update a doc comment
- Add a test case
- Fix a typo in README
- Answer a question in the code comments

---

## 📚 Recommended Resources

### Official
- [go.dev/tour](https://go.dev/tour) — A Tour of Go (start here!)
- [go.dev/doc](https://go.dev/doc) — Official Go documentation
- [pkg.go.dev](https://pkg.go.dev) — Go package documentation
- [go.dev/blog](https://go.dev/blog) — The Go Blog

### Books
- *The Go Programming Language* — Donovan & Kernighan (the classic)
- *Go in Action* — Kennedy, Ketelsen & Martin
- *100 Go Mistakes and How to Avoid Them* — Teiva Harsanyi
- *Concurrency in Go* — Katherine Cox-Buday
- *Let's Go* + *Let's Go Further* — Alex Edwards (web dev focus)

### Community
- [r/golang](https://reddit.com/r/golang) — Go subreddit
- [Gophers Slack](https://gophers.slack.com) — Community chat
- [golang-nuts mailing list](https://groups.google.com/g/golang-nuts)
- [Go Time Podcast](https://changelog.com/gotime)

### Tools
- [gopls](https://pkg.go.dev/golang.org/x/tools/gopls) — Go language server
- [golangci-lint](https://golangci-lint.run/) — Meta linter
- [delve](https://github.com/go-delve/delve) — Go debugger
- [air](https://github.com/cosmtrek/air) — Live reload for dev

---

## 📊 Progress Tracker

### Month 1 — Foundations
- [ ] Week 1: Hello, Go! (Days 1–7)
- [ ] Week 2: Control Flow, Maps & Structs (Days 8–14)
- [ ] Week 3: Interfaces, Goroutines & Errors (Days 15–21)
- [ ] Week 4: Packages, Modules & stdlib (Days 22–28)

### Month 2 — Concurrency
- [ ] Week 5: Goroutines Deep Dive (Days 29–35)
- [ ] Week 6: Sync Primitives (Days 36–42)
- [ ] Week 7: Context Package (Days 43–49)
- [ ] Week 8: Advanced Error Handling (Days 50–56)

### Month 3 — Intermediate Go
- [ ] Week 9: Generics & Closures (Days 57–63)
- [ ] Week 10: Testing & Benchmarking (Days 64–70)
- [ ] Week 11: JSON, I/O & Config (Days 71–77)
- [ ] Week 12: Strings, Regex & Templates (Days 78–84)

### Month 4 — Web & Networking
- [ ] Week 13: HTTP Servers (Days 85–91)
- [ ] Week 14: REST APIs (Days 92–98)
- [ ] Week 15: Databases (Days 99–105)
- [ ] Week 16: gRPC (Days 106–112)

### Month 5 — Systems & Advanced
- [ ] Week 17: CLI Tools (Days 113–119)
- [ ] Week 18: Reflection & Code Gen (Days 120–126)
- [ ] Week 19: Performance & Profiling (Days 127–133)
- [ ] Week 20: CGo & Advanced (Days 134–140)

### Month 6 — Capstone
- [ ] Week 21: Design & Architecture (Days 141–147)
- [ ] Week 22: Feature Implementation (Days 148–154)
- [ ] Week 23: Docs & Open Source (Days 155–161)
- [ ] Week 24: Advanced & Graduation (Days 162–168)

---

## 🏅 Go Skills Ladder

| Level | Milestone |
|-------|-----------|
| 🌱 **Beginner** | Can write and run Go programs, uses basic types and functions |
| 🌿 **Novice** | Uses slices, maps, structs, interfaces comfortably |
| 🌳 **Intermediate** | Goroutines, channels, proper error handling, testing |
| 🌲 **Advanced** | Context, generics, performance profiling, REST APIs |
| 🌴 **Expert** | Systems programming, CGo, reflection, architecture patterns |
| 🏆 **Gopher** | Contributing to Go ecosystem, mentoring others |

---

*Built with ❤️ for the Go community. Happy coding, Gopher! 🐹*
