const GUIDES_DATA = [
 {
  "order": 1,
  "slug": "variables-and-types",
  "emoji": "📦",
  "title": "Variables & Types",
  "sections": [
   {
    "heading": "What Are Variables?",
    "blocks": [
     {
      "type": "markdown",
      "content": "Variables are named storage locations for values. Go requires explicit declaration."
     },
     {
      "type": "code",
      "content": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar x int = 42\n\ty := 3.14  // short declaration\n\tconst Pi = 3.14159\n\tfmt.Println(x, y, Pi)\n}"
     }
    ]
   },
   {
    "heading": "Zero Values",
    "blocks": [
     {
      "type": "markdown",
      "content": "Every variable has a zero value — Go never leaves variables uninitialized."
     },
     {
      "type": "code",
      "content": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar i int\n\tvar f float64\n\tvar b bool\n\tvar s string\n\tfmt.Printf(\"%d %f %v %q\\n\", i, f, b, s)\n}"
     }
    ]
   },
   {
    "heading": "Type System",
    "blocks": [
     {
      "type": "markdown",
      "content": "Go is statically and strongly typed. No implicit conversions!"
     },
     {
      "type": "code",
      "content": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar i int = 42\n\tf := float64(i)  // explicit conversion\n\tfmt.Printf(\"%T %T\\n\", i, f)\n}"
     }
    ]
   },
   {
    "heading": "iota — Enumerated Constants",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport \"fmt\"\n\ntype Direction int\n\nconst (\n\tNorth Direction = iota\n\tEast\n\tSouth\n\tWest\n)\n\nfunc (d Direction) String() string {\n\treturn [...]string{\"North\", \"East\", \"South\", \"West\"}[d]\n}\n\nfunc main() {\n\tfmt.Println(North, East, South, West)\n}"
     }
    ]
   },
   {
    "heading": "Summary",
    "blocks": [
     {
      "type": "markdown",
      "content": "- Use `var` for package-level; `:=` inside functions\n- All variables have zero values\n- Explicit type conversions always\n- `iota` for auto-incrementing constants"
     }
    ]
   }
  ],
  "sectionCount": 5
 },
 {
  "order": 2,
  "slug": "functions-and-closures",
  "emoji": "⚙️",
  "title": "Functions & Closures",
  "sections": [
   {
    "heading": "Function Declaration",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport \"fmt\"\n\nfunc add(a, b int) int { return a + b }\n\nfunc divmod(a, b int) (int, int) { return a / b, a % b }\n\nfunc sum(nums ...int) int {\n\ttotal := 0\n\tfor _, n := range nums { total += n }\n\treturn total\n}\n\nfunc main() {\n\tfmt.Println(add(3, 4))\n\tq, r := divmod(17, 5)\n\tfmt.Println(q, r)\n\tfmt.Println(sum(1, 2, 3, 4, 5))\n}"
     }
    ]
   },
   {
    "heading": "Functions as Values",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport \"fmt\"\n\nfunc apply(f func(int) int, x int) int { return f(x) }\n\nfunc multiplier(n int) func(int) int {\n\treturn func(x int) int { return x * n } // closure!\n}\n\nfunc main() {\n\tsquare := func(x int) int { return x * x }\n\tfmt.Println(apply(square, 5))\n\n\tdouble := multiplier(2)\n\tfmt.Println(double(7))\n}"
     }
    ]
   },
   {
    "heading": "Defer",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tdefer fmt.Println(\"world\")\n\tfmt.Println(\"hello\")\n\t// Output: hello\\nworld\n}"
     }
    ]
   },
   {
    "heading": "Summary",
    "blocks": [
     {
      "type": "markdown",
      "content": "- Multiple return values — use `(T, error)` pattern\n- Functions are values — pass, return, assign\n- Closures capture variables from enclosing scope\n- `defer` runs at function exit (LIFO order)"
     }
    ]
   }
  ],
  "sectionCount": 4
 },
 {
  "order": 3,
  "slug": "control-flow",
  "emoji": "🔀",
  "title": "Control Flow",
  "sections": [
   {
    "heading": "if/else",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport \"fmt\"\n\nfunc abs(x int) int {\n\tif x < 0 {\n\t\treturn -x\n\t}\n\treturn x\n}\n\nfunc main() {\n\t// if with init statement\n\tif x := abs(-5); x > 3 {\n\t\tfmt.Println(\"big:\", x)\n\t}\n}"
     }
    ]
   },
   {
    "heading": "for — Go's Only Loop",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfor i := 0; i < 5; i++ { fmt.Print(i, \" \") }\n\tfmt.Println()\n\n\ts := []string{\"a\", \"b\", \"c\"}\n\tfor i, v := range s { fmt.Println(i, v) }\n\n\tm := map[string]int{\"x\": 1, \"y\": 2}\n\tfor k, v := range m { fmt.Println(k, v) }\n}"
     }
    ]
   },
   {
    "heading": "switch",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tx := 42\n\tswitch {\n\tcase x < 0:\n\t\tfmt.Println(\"negative\")\n\tcase x == 0:\n\t\tfmt.Println(\"zero\")\n\tdefault:\n\t\tfmt.Println(\"positive\")\n\t}\n}"
     }
    ]
   },
   {
    "heading": "Summary",
    "blocks": [
     {
      "type": "markdown",
      "content": "- Go has `if`, `for`, `switch` — no while, do-while\n- `for` covers all loop patterns\n- `switch` has no fall-through by default\n- `range` iterates slices, maps, strings, channels"
     }
    ]
   }
  ],
  "sectionCount": 4
 },
 {
  "order": 4,
  "slug": "structs-and-methods",
  "emoji": "🏗️",
  "title": "Structs & Methods",
  "sections": [
   {
    "heading": "Structs",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport \"fmt\"\n\ntype Person struct {\n\tName string\n\tAge  int\n}\n\nfunc NewPerson(name string, age int) *Person {\n\treturn &Person{Name: name, Age: age}\n}\n\nfunc (p *Person) Greet() string {\n\treturn fmt.Sprintf(\"Hi, I'm %s and I'm %d!\", p.Name, p.Age)\n}\n\nfunc main() {\n\tp := NewPerson(\"Alice\", 30)\n\tfmt.Println(p.Greet())\n}"
     }
    ]
   },
   {
    "heading": "Embedding",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport \"fmt\"\n\ntype Animal struct { Name string }\nfunc (a Animal) Speak() string { return a.Name + \" speaks\" }\n\ntype Dog struct {\n\tAnimal  // embedded\n\tBreed string\n}\n\nfunc main() {\n\td := Dog{Animal: Animal{\"Rex\"}, Breed: \"Lab\"}\n\tfmt.Println(d.Speak())  // promoted method\n\tfmt.Println(d.Name)     // promoted field\n}"
     }
    ]
   },
   {
    "heading": "Summary",
    "blocks": [
     {
      "type": "markdown",
      "content": "- Structs group data; methods define behavior\n- Pointer receivers for mutation/large structs\n- Embedding promotes fields and methods\n- No classes — composition over inheritance"
     }
    ]
   }
  ],
  "sectionCount": 3
 },
 {
  "order": 5,
  "slug": "interfaces",
  "emoji": "🧩",
  "title": "Interfaces",
  "sections": [
   {
    "heading": "Defining & Implementing Interfaces",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport (\n\t\"fmt\"\n\t\"math\"\n)\n\ntype Shape interface {\n\tArea() float64\n}\n\ntype Circle struct{ R float64 }\ntype Rect struct{ W, H float64 }\n\nfunc (c Circle) Area() float64 { return math.Pi * c.R * c.R }\nfunc (r Rect) Area() float64   { return r.W * r.H }\n\nfunc totalArea(shapes []Shape) float64 {\n\ttotal := 0.0\n\tfor _, s := range shapes { total += s.Area() }\n\treturn total\n}\n\nfunc main() {\n\tshapes := []Shape{Circle{5}, Rect{3, 4}}\n\tfmt.Printf(\"Total: %.2f\\n\", totalArea(shapes))\n}"
     }
    ]
   },
   {
    "heading": "Type Assertions & Switches",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport \"fmt\"\n\nfunc describe(i interface{}) {\n\tswitch v := i.(type) {\n\tcase int:\n\t\tfmt.Printf(\"int: %d\\n\", v)\n\tcase string:\n\t\tfmt.Printf(\"string: %q\\n\", v)\n\tdefault:\n\t\tfmt.Printf(\"unknown: %T\\n\", v)\n\t}\n}\n\nfunc main() {\n\tdescribe(42)\n\tdescribe(\"hello\")\n\tdescribe(true)\n}"
     }
    ]
   },
   {
    "heading": "Summary",
    "blocks": [
     {
      "type": "markdown",
      "content": "- Implemented implicitly — no `implements` keyword\n- Empty interface `any` accepts all values\n- Type assertions: `v, ok := i.(T)`\n- Design: accept interfaces, return concrete types"
     }
    ]
   }
  ],
  "sectionCount": 3
 },
 {
  "order": 6,
  "slug": "error-handling",
  "emoji": "🛡️",
  "title": "Error Handling",
  "sections": [
   {
    "heading": "The error Interface",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nvar ErrDivByZero = errors.New(\"division by zero\")\n\nfunc divide(a, b float64) (float64, error) {\n\tif b == 0 {\n\t\treturn 0, ErrDivByZero\n\t}\n\treturn a / b, nil\n}\n\nfunc main() {\n\tresult, err := divide(10, 0)\n\tif errors.Is(err, ErrDivByZero) {\n\t\tfmt.Println(\"Caught division by zero!\")\n\t} else if err != nil {\n\t\tfmt.Println(\"Error:\", err)\n\t} else {\n\t\tfmt.Println(\"Result:\", result)\n\t}\n}"
     }
    ]
   },
   {
    "heading": "Error Wrapping",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\ntype NotFoundError struct { ID int }\nfunc (e *NotFoundError) Error() string { return fmt.Sprintf(\"user %d not found\", e.ID) }\n\nfunc getUser(id int) error {\n\treturn fmt.Errorf(\"getUser: %w\", &NotFoundError{ID: id})\n}\n\nfunc main() {\n\terr := getUser(42)\n\tfmt.Println(err)\n\n\tvar nfe *NotFoundError\n\tif errors.As(err, &nfe) {\n\t\tfmt.Println(\"Not found ID:\", nfe.ID)\n\t}\n}"
     }
    ]
   },
   {
    "heading": "Summary",
    "blocks": [
     {
      "type": "markdown",
      "content": "- `error` is an interface: `Error() string`\n- Return `(T, error)` — caller checks `if err != nil`\n- `fmt.Errorf(\"%w\", err)` wraps for `errors.Is`/`errors.As`\n- Sentinel errors: `var ErrX = errors.New(\"...\")`"
     }
    ]
   }
  ],
  "sectionCount": 3
 },
 {
  "order": 7,
  "slug": "goroutines-and-channels",
  "emoji": "⚡",
  "title": "Goroutines & Channels",
  "sections": [
   {
    "heading": "Goroutines",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc worker(id int, wg *sync.WaitGroup) {\n\tdefer wg.Done()\n\tfmt.Printf(\"Worker %d\\n\", id)\n}\n\nfunc main() {\n\tvar wg sync.WaitGroup\n\tfor i := 1; i <= 5; i++ {\n\t\twg.Add(1)\n\t\tgo worker(i, &wg)\n\t}\n\twg.Wait()\n}"
     }
    ]
   },
   {
    "heading": "Channels",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport \"fmt\"\n\nfunc producer(ch chan<- int) {\n\tfor i := 0; i < 5; i++ { ch <- i }\n\tclose(ch)\n}\n\nfunc main() {\n\tch := make(chan int)\n\tgo producer(ch)\n\tfor v := range ch {\n\t\tfmt.Println(v)\n\t}\n}"
     }
    ]
   },
   {
    "heading": "Select",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\tch := make(chan string, 1)\n\tgo func() {\n\t\ttime.Sleep(50 * time.Millisecond)\n\t\tch <- \"result\"\n\t}()\n\n\tselect {\n\tcase v := <-ch:\n\t\tfmt.Println(\"Got:\", v)\n\tcase <-time.After(100 * time.Millisecond):\n\t\tfmt.Println(\"Timeout!\")\n\t}\n}"
     }
    ]
   },
   {
    "heading": "Summary",
    "blocks": [
     {
      "type": "markdown",
      "content": "- `go f()` starts a goroutine — lightweight, cheap\n- Channels: typed pipes for goroutine communication\n- Buffered channels: `make(chan T, n)`\n- `select`: wait on multiple channels\n- `close(ch)` from sender; `range ch` until closed"
     }
    ]
   }
  ],
  "sectionCount": 4
 },
 {
  "order": 8,
  "slug": "sync-and-concurrency",
  "emoji": "🔒",
  "title": "Sync & Concurrency Patterns",
  "sections": [
   {
    "heading": "sync.Mutex",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\ntype Counter struct {\n\tmu sync.Mutex\n\tv  int\n}\n\nfunc (c *Counter) Inc() { c.mu.Lock(); defer c.mu.Unlock(); c.v++ }\nfunc (c *Counter) Val() int { c.mu.Lock(); defer c.mu.Unlock(); return c.v }\n\nfunc main() {\n\tc := &Counter{}\n\tvar wg sync.WaitGroup\n\tfor i := 0; i < 1000; i++ {\n\t\twg.Add(1)\n\t\tgo func() { defer wg.Done(); c.Inc() }()\n\t}\n\twg.Wait()\n\tfmt.Println(c.Val()) // always 1000\n}"
     }
    ]
   },
   {
    "heading": "Worker Pool",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc pool(numWorkers, numJobs int) {\n\tjobs := make(chan int, numJobs)\n\tresults := make(chan int, numJobs)\n\n\tvar wg sync.WaitGroup\n\tfor w := 0; w < numWorkers; w++ {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tfor j := range jobs { results <- j * j }\n\t\t}()\n\t}\n\n\tfor j := 1; j <= numJobs; j++ { jobs <- j }\n\tclose(jobs)\n\n\tgo func() { wg.Wait(); close(results) }()\n\n\tfor r := range results { fmt.Print(r, \" \") }\n\tfmt.Println()\n}\n\nfunc main() { pool(3, 10) }"
     }
    ]
   },
   {
    "heading": "Summary",
    "blocks": [
     {
      "type": "markdown",
      "content": "- Mutex for shared state; channels for communication\n- WaitGroup to wait for goroutine groups\n- sync.Once for one-time initialization\n- Worker pool: bounded concurrency pattern\n- Use `-race` to detect data races"
     }
    ]
   }
  ],
  "sectionCount": 3
 },
 {
  "order": 9,
  "slug": "collections",
  "emoji": "📚",
  "title": "Collections: Slices & Maps",
  "sections": [
   {
    "heading": "Slices",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport \"fmt\"\n\nfunc filter(s []int, f func(int) bool) []int {\n\tvar result []int\n\tfor _, v := range s {\n\t\tif f(v) { result = append(result, v) }\n\t}\n\treturn result\n}\n\nfunc mapSlice(s []int, f func(int) int) []int {\n\tout := make([]int, len(s))\n\tfor i, v := range s { out[i] = f(v) }\n\treturn out\n}\n\nfunc main() {\n\tnums := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}\n\tevens := filter(nums, func(n int) bool { return n%2 == 0 })\n\tsquares := mapSlice(evens, func(n int) int { return n * n })\n\tfmt.Println(squares)\n}"
     }
    ]
   },
   {
    "heading": "Maps",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport (\n\t\"fmt\"\n\t\"sort\"\n\t\"strings\"\n)\n\nfunc wordCount(s string) map[string]int {\n\tcount := make(map[string]int)\n\tfor _, w := range strings.Fields(s) {\n\t\tcount[strings.ToLower(w)]++\n\t}\n\treturn count\n}\n\nfunc main() {\n\tcount := wordCount(\"the quick brown fox jumps over the lazy fox\")\n\tkeys := make([]string, 0, len(count))\n\tfor k := range count { keys = append(keys, k) }\n\tsort.Strings(keys)\n\tfor _, k := range keys {\n\t\tfmt.Printf(\"%-10s: %d\\n\", k, count[k])\n\t}\n}"
     }
    ]
   },
   {
    "heading": "Summary",
    "blocks": [
     {
      "type": "markdown",
      "content": "- Slices: dynamic, backed by array — use append, copy, range\n- Maps: hash tables — use ok-idiom for key existence\n- Both are reference types\n- Sort slices with sort.Slice"
     }
    ]
   }
  ],
  "sectionCount": 3
 },
 {
  "order": 10,
  "slug": "generics",
  "emoji": "🔷",
  "title": "Generics",
  "sections": [
   {
    "heading": "Type Parameters",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport \"fmt\"\n\nfunc Map[T, U any](s []T, f func(T) U) []U {\n\tresult := make([]U, len(s))\n\tfor i, v := range s { result[i] = f(v) }\n\treturn result\n}\n\nfunc Filter[T any](s []T, f func(T) bool) []T {\n\tvar result []T\n\tfor _, v := range s {\n\t\tif f(v) { result = append(result, v) }\n\t}\n\treturn result\n}\n\nfunc main() {\n\tnums := []int{1, 2, 3, 4, 5}\n\tsquared := Map(nums, func(n int) int { return n * n })\n\tevens := Filter(nums, func(n int) bool { return n%2 == 0 })\n\tfmt.Println(squared, evens)\n\n\t// Works with strings too!\n\twords := []string{\"hello\", \"world\", \"go\"}\n\tupper := Map(words, strings.ToUpper)\n\tfmt.Println(upper)\n}"
     }
    ]
   },
   {
    "heading": "Generic Types",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport \"fmt\"\n\ntype Stack[T any] struct {\n\titems []T\n}\n\nfunc (s *Stack[T]) Push(v T) { s.items = append(s.items, v) }\nfunc (s *Stack[T]) Pop() (T, bool) {\n\tvar zero T\n\tif len(s.items) == 0 { return zero, false }\n\tv := s.items[len(s.items)-1]\n\ts.items = s.items[:len(s.items)-1]\n\treturn v, true\n}\nfunc (s *Stack[T]) Len() int { return len(s.items) }\n\nfunc main() {\n\ts := &Stack[int]{}\n\ts.Push(1); s.Push(2); s.Push(3)\n\tfor s.Len() > 0 {\n\t\tv, _ := s.Pop()\n\t\tfmt.Print(v, \" \")\n\t}\n}"
     }
    ]
   },
   {
    "heading": "Constraints",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport (\n\t\"fmt\"\n\t\"golang.org/x/exp/constraints\"\n)\n\nfunc Min[T constraints.Ordered](a, b T) T {\n\tif a < b { return a }\n\treturn b\n}\n\nfunc main() {\n\tfmt.Println(Min(3, 5))\n\tfmt.Println(Min(3.14, 2.71))\n\tfmt.Println(Min(\"apple\", \"banana\"))\n}"
     }
    ]
   },
   {
    "heading": "Summary",
    "blocks": [
     {
      "type": "markdown",
      "content": "- Type parameters in `[T Constraint]`\n- `any` = no constraint; `comparable` = ==\n- `~T` matches types with underlying type T\n- Enables reusable data structures and algorithms"
     }
    ]
   }
  ],
  "sectionCount": 4
 },
 {
  "order": 11,
  "slug": "packages-and-modules",
  "emoji": "📁",
  "title": "Packages & Modules",
  "sections": [
   {
    "heading": "Package Structure",
    "blocks": [
     {
      "type": "markdown",
      "content": "```\nmyapp/\n├── go.mod\n├── main.go          (package main)\n└── internal/\n    ├── domain/\n    │   └── user.go  (package domain)\n    └── store/\n        └── store.go (package store)\n```"
     },
     {
      "type": "code",
      "content": "// Exported = uppercase first letter\n// Unexported = lowercase first letter\n\npackage mypackage\n\nconst MaxUsers = 1000  // exported\nconst defaultTimeout = 30  // unexported\n\ntype User struct {  // exported\n\tName  string  // exported field\n\tpassword string  // unexported field\n}\n\nfunc NewUser(name, pw string) *User {  // exported\n\treturn &User{Name: name, password: pw}\n}\n\nfunc (u *User) validate() bool {  // unexported\n\treturn u.Name != \"\" && u.password != \"\"\n}"
     }
    ]
   },
   {
    "heading": "Module Commands",
    "blocks": [
     {
      "type": "markdown",
      "content": "```bash\ngo mod init github.com/you/myapp  # Initialize module\ngo get package@version             # Add dependency  \ngo mod tidy                       # Clean up\ngo mod vendor                     # Vendor dependencies\ngo list -m all                    # List all deps\n```"
     }
    ]
   },
   {
    "heading": "Summary",
    "blocks": [
     {
      "type": "markdown",
      "content": "- Package = directory; one package per directory\n- Module = collection of packages with go.mod\n- Uppercase = exported; lowercase = unexported\n- `internal/` directory restricts access to parent module"
     }
    ]
   }
  ],
  "sectionCount": 3
 },
 {
  "order": 12,
  "slug": "testing",
  "emoji": "🧪",
  "title": "Testing in Go",
  "sections": [
   {
    "heading": "Unit Tests",
    "blocks": [
     {
      "type": "code",
      "content": "// add_test.go\npackage main\n\nimport \"testing\"\n\nfunc Add(a, b int) int { return a + b }\n\nfunc TestAdd(t *testing.T) {\n\ttests := []struct {\n\t\tname string\n\t\ta, b int\n\t\twant int\n\t}{\n\t\t{\"positive\", 2, 3, 5},\n\t\t{\"negative\", -1, -2, -3},\n\t\t{\"zero\", 0, 0, 0},\n\t}\n\n\tfor _, tc := range tests {\n\t\tt.Run(tc.name, func(t *testing.T) {\n\t\t\tgot := Add(tc.a, tc.b)\n\t\t\tif got != tc.want {\n\t\t\t\tt.Errorf(\"Add(%d,%d) = %d, want %d\", tc.a, tc.b, got, tc.want)\n\t\t\t}\n\t\t})\n\t}\n}"
     }
    ]
   },
   {
    "heading": "Benchmarks",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport (\n\t\"strings\"\n\t\"testing\"\n)\n\nfunc BenchmarkStringBuilder(b *testing.B) {\n\tfor n := 0; n < b.N; n++ {\n\t\tvar sb strings.Builder\n\t\tfor i := 0; i < 100; i++ {\n\t\t\tsb.WriteString(\"hello\")\n\t\t}\n\t\t_ = sb.String()\n\t}\n}"
     }
    ]
   },
   {
    "heading": "Summary",
    "blocks": [
     {
      "type": "markdown",
      "content": "- Files ending in `_test.go` contain tests\n- `func TestXxx(t *testing.T)` — unit tests\n- `func BenchmarkXxx(b *testing.B)` — benchmarks\n- Table-driven tests: idiomatic Go testing pattern\n- `go test -race` — detect data races\n- `go test -cover` — measure code coverage"
     }
    ]
   }
  ],
  "sectionCount": 3
 },
 {
  "order": 13,
  "slug": "io-and-files",
  "emoji": "💾",
  "title": "I/O & File Operations",
  "sections": [
   {
    "heading": "Reading & Writing Files",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"os\"\n)\n\nfunc main() {\n\t// Write\n\tos.WriteFile(\"test.txt\", []byte(\"Hello, Go!\\nLine 2\\n\"), 0644)\n\n\t// Read all at once\n\tdata, _ := os.ReadFile(\"test.txt\")\n\tfmt.Println(string(data))\n\n\t// Read line by line\n\tf, _ := os.Open(\"test.txt\")\n\tdefer f.Close()\n\tscanner := bufio.NewScanner(f)\n\tfor scanner.Scan() {\n\t\tfmt.Println(\"Line:\", scanner.Text())\n\t}\n\n\tos.Remove(\"test.txt\")\n}"
     }
    ]
   },
   {
    "heading": "io.Reader and io.Writer",
    "blocks": [
     {
      "type": "markdown",
      "content": "Go's composition through interfaces."
     },
     {
      "type": "code",
      "content": "package main\n\nimport (\n\t\"io\"\n\t\"os\"\n\t\"strings\"\n)\n\nfunc process(r io.Reader, w io.Writer) error {\n\t_, err := io.Copy(w, r)\n\treturn err\n}\n\nfunc main() {\n\t// From string to stdout\n\tprocess(strings.NewReader(\"Hello, World!\\n\"), os.Stdout)\n\n\t// Can also use files, bytes.Buffer, network conn...\n}"
     }
    ]
   },
   {
    "heading": "Summary",
    "blocks": [
     {
      "type": "markdown",
      "content": "- `os.ReadFile` / `os.WriteFile` — simple file I/O\n- `bufio.Scanner` — line-by-line reading\n- `io.Reader` / `io.Writer` — composition interfaces\n- Always `defer f.Close()` after opening\n- `filepath.Join` for cross-platform paths"
     }
    ]
   }
  ],
  "sectionCount": 3
 },
 {
  "order": 14,
  "slug": "http-and-web",
  "emoji": "🌐",
  "title": "HTTP & Web Programming",
  "sections": [
   {
    "heading": "HTTP Server",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"net/http\"\n)\n\ntype Response struct {\n\tMessage string `json:\"message\"`\n\tStatus  int    `json:\"status\"`\n}\n\nfunc handler(w http.ResponseWriter, r *http.Request) {\n\tw.Header().Set(\"Content-Type\", \"application/json\")\n\tjson.NewEncoder(w).Encode(Response{\n\t\tMessage: fmt.Sprintf(\"Hello, %s!\", r.URL.Query().Get(\"name\")),\n\t\tStatus:  200,\n\t})\n}\n\nfunc main() {\n\thttp.HandleFunc(\"/hello\", handler)\n\tfmt.Println(\"Serving on :8080\")\n\t// http.ListenAndServe(\":8080\", nil)\n}"
     }
    ]
   },
   {
    "heading": "Middleware",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"time\"\n)\n\nfunc logging(next http.Handler) http.Handler {\n\treturn http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\tstart := time.Now()\n\t\tnext.ServeHTTP(w, r)\n\t\tfmt.Printf(\"%s %s %v\\n\", r.Method, r.URL.Path, time.Since(start))\n\t})\n}\n\nfunc main() {\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"/\", func(w http.ResponseWriter, r *http.Request) {\n\t\tfmt.Fprintln(w, \"Hello!\")\n\t})\n\t// http.ListenAndServe(\":8080\", logging(mux))\n}"
     }
    ]
   },
   {
    "heading": "Summary",
    "blocks": [
     {
      "type": "markdown",
      "content": "- `http.ListenAndServe(addr, handler)` — start HTTP server\n- `http.Handler` interface: `ServeHTTP(w, r)`\n- `http.HandlerFunc` — function adapter for Handler\n- Middleware: wraps handlers for cross-cutting concerns\n- Use context for cancellation in long-running handlers"
     }
    ]
   }
  ],
  "sectionCount": 3
 },
 {
  "order": 15,
  "slug": "performance-profiling",
  "emoji": "🚀",
  "title": "Performance & Profiling",
  "sections": [
   {
    "heading": "Benchmarking",
    "blocks": [
     {
      "type": "code",
      "content": "package main\n\nimport (\n\t\"testing\"\n\t\"strings\"\n)\n\nfunc concat(n int) string {\n\ts := \"\"\n\tfor i := 0; i < n; i++ {\n\t\ts += \"x\"  // O(n²) — avoid!\n\t}\n\treturn s\n}\n\nfunc concatBuilder(n int) string {\n\tvar b strings.Builder\n\tfor i := 0; i < n; i++ {\n\t\tb.WriteByte('x')\n\t}\n\treturn b.String()\n}\n\nfunc BenchmarkConcat(b *testing.B) {\n\tfor n := 0; n < b.N; n++ { concat(100) }\n}\n\nfunc BenchmarkBuilder(b *testing.B) {\n\tfor n := 0; n < b.N; n++ { concatBuilder(100) }\n}"
     }
    ]
   },
   {
    "heading": "Profiling",
    "blocks": [
     {
      "type": "markdown",
      "content": "```bash\n# CPU profile\ngo test -bench=. -cpuprofile=cpu.prof\ngo tool pprof cpu.prof\n\n# Memory profile  \ngo test -bench=. -memprofile=mem.prof\ngo tool pprof mem.prof\n\n# In web UI:\n# go tool pprof -http=:8080 cpu.prof\n```"
     }
    ]
   },
   {
    "heading": "Key Optimization Tips",
    "blocks": [
     {
      "type": "markdown",
      "content": "1. Measure before optimizing — benchmark first!\n2. Use `strings.Builder` for string concatenation\n3. Pre-allocate slices with `make([]T, 0, cap)`\n4. Use `sync.Pool` for frequently allocated objects\n5. Minimize allocations — escape analysis (`go build -gcflags='-m'`)\n6. Use `int` (not interface{}) where possible\n7. Profile in production — pprof HTTP endpoints"
     }
    ]
   },
   {
    "heading": "Summary",
    "blocks": [
     {
      "type": "markdown",
      "content": "- `go test -bench=.` — run benchmarks\n- `go test -race` — detect data races\n- `net/http/pprof` — CPU, memory, goroutine profiles\n- Profile before optimizing; measure after\n- Understand escape analysis to control allocations"
     }
    ]
   }
  ],
  "sectionCount": 4
 }
];
