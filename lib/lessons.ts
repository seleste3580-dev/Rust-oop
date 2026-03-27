import { Lesson } from './types'

export const lessons: Lesson[] = [
  // Rust Basics - Beginner
  {
    id: 'rust-intro',
    title: 'Introduction to Rust',
    description: 'Learn the fundamentals of Rust programming, including setup, syntax, and core concepts.',
    topic: 'rust-basics',
    difficulty: 'beginner',
    duration: 45,
    content: 'Rust is a systems programming language that runs blazingly fast, prevents segfaults, and guarantees thread safety. In this lesson, you\'ll learn about Rust\'s ownership system, which is the core concept that makes Rust unique. You\'ll also discover how to set up your development environment and write your first Rust program.',
    codeExamples: [
      {
        id: 'hello-world',
        language: 'rust',
        title: 'Hello, World!',
        code: 'fn main() {\n    println!("Hello, world!");\n}',
        description: 'Your first Rust program',
      },
      {
        id: 'variables',
        language: 'rust',
        title: 'Variables and Mutability',
        code: 'fn main() {\n    let mut x = 5;\n    println!("x is: {}", x);\n    x = 6;\n    println!("x is now: {}", x);\n}',
        description: 'Understanding mutable and immutable variables',
      },
    ],
  },
  {
    id: 'ownership',
    title: 'Understanding Ownership',
    description: 'Deep dive into Rust\'s ownership system - the cornerstone of memory safety.',
    topic: 'rust-basics',
    difficulty: 'beginner',
    duration: 60,
    content: 'Ownership is Rust\'s most unique feature. It enables Rust to make memory safety guarantees without needing a garbage collector. Understanding ownership is crucial to becoming a Rust programmer. This lesson covers ownership rules, borrowing, and references.',
    codeExamples: [
      {
        id: 'ownership-rules',
        language: 'rust',
        title: 'Ownership Rules',
        code: 'fn main() {\n    let s1 = String::from("hello");\n    let s2 = s1; // s1\'s value moves to s2\n    // println!("{}", s1); // This would cause an error!\n    println!("{}", s2); // This works\n}',
        description: 'Moving values',
      },
    ],
  },
  {
    id: 'rust-structs',
    title: 'Structs and Methods',
    description: 'Learn how to organize data with structs and implement methods.',
    topic: 'rust-basics',
    difficulty: 'beginner',
    duration: 50,
    content: 'Structs are custom data types that group related data. They\'re similar to structs in C or objects in other languages. This lesson teaches you how to define structs, create instances, and implement methods on them.',
    codeExamples: [
      {
        id: 'struct-definition',
        language: 'rust',
        title: 'Defining a Struct',
        code: 'struct User {\n    username: String,\n    email: String,\n    sign_in_count: u64,\n}\n\nfn main() {\n    let user = User {\n        username: String::from("alice"),\n        email: String::from("alice@example.com"),\n        sign_in_count: 1,\n    };\n}',
        description: 'Creating custom data types',
      },
    ],
  },

  // OOP Patterns - Beginner
  {
    id: 'oop-intro',
    title: 'Object-Oriented Programming Basics',
    description: 'Introduction to OOP concepts in Rust - encapsulation, inheritance, and polymorphism.',
    topic: 'oop-patterns',
    difficulty: 'beginner',
    duration: 55,
    content: 'While Rust isn\'t a traditional OOP language, it supports object-oriented patterns. This lesson introduces encapsulation, structs as objects, and methods. You\'ll learn how to leverage Rust\'s type system to write clean, maintainable code.',
    codeExamples: [
      {
        id: 'method-impl',
        language: 'rust',
        title: 'Implementing Methods',
        code: 'struct Circle {\n    radius: f64,\n}\n\nimpl Circle {\n    fn area(&self) -> f64 {\n        std::f64::consts::PI * self.radius * self.radius\n    }\n}',
        description: 'Using impl blocks for methods',
      },
    ],
  },
  {
    id: 'traits-intro',
    title: 'Traits: Rust\'s Answer to Polymorphism',
    description: 'Learn about traits - Rust\'s approach to polymorphism and code reuse.',
    topic: 'oop-patterns',
    difficulty: 'beginner',
    duration: 50,
    content: 'Traits define shared behavior between types. They\'re similar to interfaces in other languages. Traits enable polymorphism in Rust, allowing you to write flexible, reusable code.',
    codeExamples: [
      {
        id: 'trait-definition',
        language: 'rust',
        title: 'Defining a Trait',
        code: 'trait Drawable {\n    fn draw(&self);\n}\n\nstruct Circle;\n\nimpl Drawable for Circle {\n    fn draw(&self) {\n        println!("Drawing circle");\n    }\n}',
        description: 'Creating and implementing traits',
      },
    ],
  },

  // Embedded Systems - Beginner
  {
    id: 'embedded-intro',
    title: 'Embedded Systems with Rust',
    description: 'Introduction to embedded systems programming using Rust.',
    topic: 'embedded-systems',
    difficulty: 'beginner',
    duration: 60,
    content: 'Rust is excellent for embedded systems due to its safety guarantees, minimal runtime, and performance. This lesson introduces embedded programming concepts, hardware interaction, and setting up your embedded development environment.',
    codeExamples: [
      {
        id: 'embedded-setup',
        language: 'rust',
        title: 'Simple Embedded Program',
        code: '#![no_std]\n#![no_main]\n\n#[no_mangle]\npub extern "C" fn main() -> ! {\n    // Your embedded code here\n    loop {}\n}',
        description: 'Bare metal Rust program structure',
      },
    ],
  },

  // Rust Basics - Intermediate
  {
    id: 'patterns-matching',
    title: 'Pattern Matching and Enums',
    description: 'Master Rust\'s powerful pattern matching with enums and the match expression.',
    topic: 'rust-basics',
    difficulty: 'intermediate',
    duration: 55,
    content: 'Enums and pattern matching are powerful features in Rust. They allow you to define types that can be one of several variants and write exhaustive code that handles all possible cases. This lesson covers enum definitions, match expressions, and if let patterns.',
    codeExamples: [
      {
        id: 'enum-match',
        language: 'rust',
        title: 'Enums and Pattern Matching',
        code: 'enum Message {\n    Quit,\n    Move { x: i32, y: i32 },\n    Write(String),\n}\n\nmatch msg {\n    Message::Quit => println!("Quit"),\n    Message::Move { x, y } => println!("Move to {}, {}", x, y),\n    Message::Write(s) => println!("Write: {}", s),\n}',
        description: 'Using enums with pattern matching',
      },
    ],
  },
  {
    id: 'error-handling',
    title: 'Error Handling with Result and Option',
    description: 'Learn Rust\'s idiomatic error handling patterns.',
    topic: 'rust-basics',
    difficulty: 'intermediate',
    duration: 50,
    content: 'Rust doesn\'t have exceptions. Instead, it uses Result<T, E> and Option<T> for error handling. This lesson teaches you how to create functions that return results, handle errors gracefully, and use combinators for elegant error handling.',
    codeExamples: [
      {
        id: 'result-usage',
        language: 'rust',
        title: 'Working with Results',
        code: 'fn divide(a: i32, b: i32) -> Result<i32, String> {\n    if b == 0 {\n        Err(String::from("Division by zero"))\n    } else {\n        Ok(a / b)\n    }\n}\n\nmatch divide(10, 2) {\n    Ok(result) => println!("Result: {}", result),\n    Err(e) => println!("Error: {}", e),\n}',
        description: 'Error handling with Result',
      },
    ],
  },

  // OOP Patterns - Intermediate
  {
    id: 'design-patterns',
    title: 'Design Patterns in Rust',
    description: 'Explore classic design patterns and how to implement them in Rust.',
    topic: 'oop-patterns',
    difficulty: 'intermediate',
    duration: 65,
    content: 'Design patterns are reusable solutions to common programming problems. This lesson covers several important patterns like Builder, Factory, and Observer, showing how to implement them idiomatically in Rust.',
    codeExamples: [
      {
        id: 'builder-pattern',
        language: 'rust',
        title: 'Builder Pattern',
        code: 'struct Config {\n    host: String,\n    port: u16,\n}\n\nimpl Config {\n    fn new(host: String, port: u16) -> Self {\n        Config { host, port }\n    }\n}',
        description: 'Implementing the Builder pattern',
      },
    ],
  },

  // Embedded Systems - Intermediate
  {
    id: 'microcontroller-basics',
    title: 'Microcontroller Programming',
    description: 'Program microcontrollers using Rust - GPIO, interrupts, and peripherals.',
    topic: 'embedded-systems',
    difficulty: 'intermediate',
    duration: 70,
    content: 'Learn how to interact with microcontroller hardware using Rust. This lesson covers GPIO manipulation, timer interrupts, UART communication, and working with Hardware Abstraction Layers (HALs).',
    codeExamples: [
      {
        id: 'gpio-example',
        language: 'rust',
        title: 'GPIO Control',
        code: '// Using STM32 HAL\nlet dp = stm32f4::Peripherals::take().unwrap();\nlet port = &dp.GPIOA;\nport.moder.modify(|_, w| w.moder0().output());',
        description: 'Controlling GPIO pins',
      },
    ],
  },

  // Advanced Lessons
  {
    id: 'advanced-lifetimes',
    title: 'Advanced Lifetimes',
    description: 'Master lifetimes - Rust\'s approach to managing borrowed data.',
    topic: 'rust-basics',
    difficulty: 'advanced',
    duration: 75,
    content: 'Lifetimes are how Rust ensures references are always valid. This advanced lesson covers lifetime annotations, variance, and solving complex borrowing problems.',
    codeExamples: [
      {
        id: 'lifetime-annotation',
        language: 'rust',
        title: 'Lifetime Annotations',
        code: 'fn longest<\'a>(x: &\'a str, y: &\'a str) -> &\'a str {\n    if x.len() > y.len() { x } else { y }\n}',
        description: 'Explicit lifetime annotations',
      },
    ],
  },
  {
    id: 'unsafe-rust',
    title: 'Unsafe Rust and FFI',
    description: 'Learn when and how to use unsafe Rust for performance-critical code.',
    topic: 'rust-basics',
    difficulty: 'advanced',
    duration: 80,
    content: 'Sometimes you need to do things that Rust\'s safety guarantees prevent. This lesson covers unsafe code blocks, calling C functions via FFI, and writing safe abstractions around unsafe code.',
    codeExamples: [
      {
        id: 'unsafe-block',
        language: 'rust',
        title: 'Unsafe Code',
        code: 'fn dangerous() {\n    unsafe {\n        let x = 5;\n        let r = &x as *const i32;\n        println!("Dereferencing: {}", *r);\n    }\n}',
        description: 'Working with raw pointers',
      },
    ],
  },
  {
    id: 'async-await',
    title: 'Async/Await and Concurrency',
    description: 'Build high-performance concurrent applications with async/await.',
    topic: 'rust-basics',
    difficulty: 'advanced',
    duration: 85,
    content: 'Rust\'s async/await system allows you to write concurrent code that\'s both fast and readable. Learn about futures, async functions, executors, and building scalable applications.',
    codeExamples: [
      {
        id: 'async-function',
        language: 'rust',
        title: 'Async Functions',
        code: 'async fn fetch_data() -> String {\n    // Simulating async operation\n    String::from("data")\n}\n\n#[tokio::main]\nasync fn main() {\n    let data = fetch_data().await;\n    println!("{}", data);\n}',
        description: 'Writing async code',
      },
    ],
  },
  {
    id: 'advanced-oop',
    title: 'Advanced OOP and Type Systems',
    description: 'Explore advanced OOP techniques using Rust\'s type system.',
    topic: 'oop-patterns',
    difficulty: 'advanced',
    duration: 70,
    content: 'Leverage Rust\'s advanced type features to build sophisticated object-oriented architectures. This lesson covers trait objects, associated types, higher-ranked trait bounds, and more.',
    codeExamples: [
      {
        id: 'trait-object',
        language: 'rust',
        title: 'Trait Objects',
        code: 'trait Animal {\n    fn sound(&self) -> String;\n}\n\nfn main() {\n    let animals: Vec<Box<dyn Animal>> = vec![\n        Box::new(Dog),\n        Box::new(Cat),\n    ];\n}',
        description: 'Dynamic dispatch with trait objects',
      },
    ],
  },
  {
    id: 'rtos-systems',
    title: 'Real-Time Operating Systems',
    description: 'Build real-time systems with Rust - scheduling, interrupts, and synchronization.',
    topic: 'embedded-systems',
    difficulty: 'advanced',
    duration: 90,
    content: 'Real-time systems have strict timing requirements. Learn how to use Rust for RTOS development, handling interrupts safely, task scheduling, and inter-process communication.',
    codeExamples: [
      {
        id: 'rtos-task',
        language: 'rust',
        title: 'RTOS Task',
        code: 'use rtos::prelude::*;\n\n#[task]\nfn periodic_task() {\n    println!("Task running");\n}\n\n#[main]\nfn init() {\n    periodic_task::spawn().ok();\n}',
        description: 'Creating RTOS tasks',
      },
    ],
  },

  // Additional Rust Basics - Beginner
  {
    id: 'data-types',
    title: 'Data Types and Collections',
    description: 'Explore Rust\'s rich type system including scalars, strings, and collection types.',
    topic: 'rust-basics',
    difficulty: 'beginner',
    duration: 55,
    content: 'Rust provides a variety of data types to work with different kinds of data. Learn about integers, floats, booleans, characters, strings, vectors, and hashmaps. Understanding these types is essential for writing effective Rust code.',
    codeExamples: [
      {
        id: 'scalar-types',
        language: 'rust',
        title: 'Scalar Types',
        code: 'fn main() {\n    let x: i32 = 42;\n    let y: f64 = 3.14;\n    let is_rust_fun: bool = true;\n    let emoji: char = \'🦀\';\n    println!("x: {}, y: {}, fun: {}, emoji: {}", x, y, is_rust_fun, emoji);\n}',
        description: 'Working with basic scalar types',
      },
      {
        id: 'collections',
        language: 'rust',
        title: 'Collections: Vec and HashMap',
        code: 'use std::collections::HashMap;\n\nfn main() {\n    let mut numbers = vec![1, 2, 3, 4, 5];\n    numbers.push(6);\n    \n    let mut map = HashMap::new();\n    map.insert("Rust", 90);\n    map.insert("OOP", 95);\n    println!("Rust score: {}", map.get("Rust").unwrap());\n}',
        description: 'Using vectors and hashmaps',
      },
    ],
  },

  {
    id: 'control-flow',
    title: 'Control Flow and Loops',
    description: 'Master if/else, match, and various loop constructs in Rust.',
    topic: 'rust-basics',
    difficulty: 'beginner',
    duration: 40,
    content: 'Control flow is how you specify which code executes depending on whether a condition is true. Rust provides if/else, match statements, and three loop types: loop, while, and for. Learn when to use each.',
    codeExamples: [
      {
        id: 'if-else-match',
        language: 'rust',
        title: 'If/Else and Match',
        code: 'fn main() {\n    let number = 5;\n    \n    if number > 0 {\n        println!("Positive");\n    } else if number < 0 {\n        println!("Negative");\n    } else {\n        println!("Zero");\n    }\n    \n    match number {\n        1..=5 => println!("1 to 5"),\n        6..=10 => println!("6 to 10"),\n        _ => println!("Other"),\n    }\n}',
        description: 'Control flow structures',
      },
      {
        id: 'loops',
        language: 'rust',
        title: 'Loop Types',
        code: 'fn main() {\n    // Loop\n    let mut counter = 0;\n    loop {\n        counter += 1;\n        if counter == 3 { break; }\n    }\n    \n    // While\n    let mut n = 0;\n    while n < 5 { n += 1; }\n    \n    // For\n    for i in 0..5 { println!("{}", i); }\n}',
        description: 'Using different loop types',
      },
    ],
  },

  {
    id: 'functions',
    title: 'Functions and Scope',
    description: 'Learn to write reusable functions and understand variable scope.',
    topic: 'rust-basics',
    difficulty: 'beginner',
    duration: 45,
    content: 'Functions are the building blocks of Rust programs. Learn how to define functions with parameters, return values, and understand Rust\'s scoping rules. Functions can take ownership or borrow values.',
    codeExamples: [
      {
        id: 'function-definition',
        language: 'rust',
        title: 'Functions with Parameters and Returns',
        code: 'fn add(x: i32, y: i32) -> i32 {\n    x + y\n}\n\nfn greet(name: &str) -> String {\n    format!("Hello, {}!", name)\n}\n\nfn main() {\n    println!("{}", add(2, 3));\n    println!("{}", greet("Rust"));\n}',
        description: 'Creating and calling functions',
      },
      {
        id: 'function-expressions',
        language: 'rust',
        title: 'Expressions vs Statements',
        code: 'fn main() {\n    let y = {\n        let x = 3;\n        x + 1  // Note: no semicolon! This is an expression\n    };\n    println!("y: {}", y);  // y is 4\n    \n    // With semicolon it\'s a statement\n    let z = {\n        let x = 3;\n        x + 1;  // This returns unit type ()\n    };\n}',
        description: 'Understanding expressions and statements',
      },
    ],
  },

  {
    id: 'borrowing-references',
    title: 'Borrowing and References',
    description: 'Master Rust\'s borrowing system and immutable/mutable references.',
    topic: 'rust-basics',
    difficulty: 'beginner',
    duration: 50,
    content: 'Borrowing allows you to use data without taking ownership. Learn the difference between immutable and mutable references, and understand Rust\'s borrowing rules that prevent data races.',
    codeExamples: [
      {
        id: 'immutable-references',
        language: 'rust',
        title: 'Immutable References',
        code: 'fn calculate_length(s: &String) -> usize {\n    s.len()  // s is borrowed, not owned\n}  // s goes out of scope here, but it doesn\'t own the data\n\nfn main() {\n    let s1 = String::from("hello");\n    let len = calculate_length(&s1);  // Pass reference\n    println!("Length of \'{}\'  is {}", s1, len);\n}',
        description: 'Using immutable references',
      },
      {
        id: 'mutable-references',
        language: 'rust',
        title: 'Mutable References',
        code: 'fn change(s: &mut String) {\n    s.push_str(" world");\n}\n\nfn main() {\n    let mut s = String::from("hello");\n    change(&mut s);\n    println!("{}", s);  // Prints: hello world\n}',
        description: 'Modifying borrowed data',
      },
    ],
  },

  // Additional OOP Patterns - Beginner/Intermediate
  {
    id: 'encapsulation',
    title: 'Encapsulation in Rust',
    description: 'Learn how to encapsulate data and behavior using modules and visibility.',
    topic: 'oop-patterns',
    difficulty: 'beginner',
    duration: 50,
    content: 'Encapsulation is about bundling data and methods together while hiding internal implementation details. Rust provides modules and pub keyword for controlling visibility. This lesson covers module organization and information hiding.',
    codeExamples: [
      {
        id: 'modules-visibility',
        language: 'rust',
        title: 'Modules and Privacy',
        code: 'mod food {\n    pub struct Appetizer {\n        pub name: String,\n    }\n    \n    struct SecretRecipe {\n        // Private - can\'t be accessed from outside\n        ingredients: Vec<String>,\n    }\n}\n\nfn main() {\n    let mut meal = food::Appetizer {\n        name: String::from("Salad"),\n    };\n    println!("{}", meal.name);\n}',
        description: 'Module organization and visibility',
      },
      {
        id: 'getter-setter',
        language: 'rust',
        title: 'Getters and Setters',
        code: 'struct User {\n    name: String,\n    age: u32,\n}\n\nimpl User {\n    pub fn new(name: String, age: u32) -> User {\n        User { name, age }\n    }\n    \n    pub fn name(&self) -> &str { &self.name }\n    pub fn age(&self) -> u32 { self.age }\n    pub fn set_age(&mut self, age: u32) { self.age = age; }\n}',
        description: 'Creating getter and setter methods',
      },
    ],
  },

  {
    id: 'trait-implementation',
    title: 'Advanced Trait Usage',
    description: 'Master trait bounds, default implementations, and trait composition.',
    topic: 'oop-patterns',
    difficulty: 'intermediate',
    duration: 60,
    content: 'Traits are Rust\'s solution to code reuse and polymorphism. Learn about trait objects, trait bounds in generic functions, default implementations, and how to compose traits effectively.',
    codeExamples: [
      {
        id: 'trait-bounds',
        language: 'rust',
        title: 'Trait Bounds with Generics',
        code: 'use std::fmt::Display;\n\nfn print_it<T: Display>(val: T) {\n    println!("{}", val);\n}\n\nfn compare<T: PartialOrd>(a: T, b: T) -> T {\n    if a < b { a } else { b }\n}\n\nfn main() {\n    print_it(42);\n    print_it("Hello");\n}',
        description: 'Using trait bounds with generic types',
      },
      {
        id: 'default-trait-methods',
        language: 'rust',
        title: 'Default Trait Implementations',
        code: 'trait Summary {\n    fn summarize(&self) -> String {\n        String::from("(Read more...)")\n    }\n}\n\nstruct Article {\n    title: String,\n}\n\nimpl Summary for Article {}\n\nfn main() {\n    let article = Article { title: "Rust".to_string() };\n    println!("{}", article.summarize());\n}',
        description: 'Providing default trait method implementations',
      },
    ],
  },

  // Additional Embedded Systems
  {
    id: 'hal-abstractions',
    title: 'Hardware Abstraction Layers',
    description: 'Work with HALs to abstract hardware details and improve code portability.',
    topic: 'embedded-systems',
    difficulty: 'intermediate',
    duration: 65,
    content: 'Hardware Abstraction Layers (HALs) provide a high-level interface to microcontroller hardware. Learn how to use HALs from different chip manufacturers and write portable embedded code.',
    codeExamples: [
      {
        id: 'stm32-hal',
        language: 'rust',
        title: 'STM32 HAL Example',
        code: 'use stm32f4xx_hal::{\n    prelude::*,\n    gpio::{gpioc::PC13, Output, PushPull},\n};\n\nfn main() {\n    let cp = cortex_m::Peripherals::take().unwrap();\n    let dp = stm32f4::Peripherals::take().unwrap();\n    \n    let gpioc = dp.GPIOC.split();\n    let mut led = gpioc.pc13.into_push_pull_output();\n    \n    loop {\n        led.toggle().unwrap();\n    }\n}',
        description: 'Using STM32 HAL for GPIO control',
      },
    ],
  },

  {
    id: 'dma-interrupts',
    title: 'DMA and Interrupt Handling',
    description: 'Master Direct Memory Access and interrupt-driven programming.',
    topic: 'embedded-systems',
    difficulty: 'advanced',
    duration: 80,
    content: 'Direct Memory Access (DMA) and interrupts are critical for efficient embedded systems. Learn how to set up interrupt handlers, use DMA for efficient data transfers, and handle multiple interrupts safely.',
    codeExamples: [
      {
        id: 'interrupt-handler',
        language: 'rust',
        title: 'Setting Up Interrupt Handler',
        code: 'use cortex_m::interrupt;\nuse cortex_m_rt::entry;\n\nstatic COUNTER: atomic::AtomicU32 = atomic::AtomicU32::new(0);\n\n#[interrupt]\nfn UART1() {\n    COUNTER.fetch_add(1, Ordering::SeqCst);\n    // Clear interrupt flag\n}\n\n#[entry]\nfn main() -> ! {\n    interrupt::enable();\n    loop {}\n}',
        description: 'Handling hardware interrupts',
      },
    ],
  },

  {
    id: 'generic-programming',
    title: 'Generic Programming',
    description: 'Master Rust\'s generic type system for writing reusable code.',
    topic: 'rust-basics',
    difficulty: 'intermediate',
    duration: 55,
    content: 'Generics allow you to write code that works with many types. Learn about generic functions, generic structs, and how generics are compiled into monomorphic code for zero-cost abstraction.',
    codeExamples: [
      {
        id: 'generic-function',
        language: 'rust',
        title: 'Generic Functions',
        code: 'fn largest<T: PartialOrd + Copy>(list: &[T]) -> T {\n    let mut largest = list[0];\n    for &item in list.iter() {\n        if item > largest {\n            largest = item;\n        }\n    }\n    largest\n}\n\nfn main() {\n    println!("{}", largest(&[3, 7, 2, 9, 1]));\n    println!("{}", largest(&[3.14, 2.71, 1.41]));\n}',
        description: 'Writing functions that work with multiple types',
      },
      {
        id: 'generic-struct',
        language: 'rust',
        title: 'Generic Structs',
        code: 'struct Point<T> {\n    x: T,\n    y: T,\n}\n\nimpl<T> Point<T> {\n    fn x(&self) -> &T { &self.x }\n}\n\nfn main() {\n    let p1 = Point { x: 5, y: 10 };\n    let p2 = Point { x: 1.0, y: 4.0 };\n    println!("{}", p1.x());\n}',
        description: 'Creating generic struct types',
      },
    ],
  },

  {
    id: 'iterator-patterns',
    title: 'Iterators and Functional Programming',
    description: 'Write expressive code using Rust\'s iterator adapters and combinators.',
    topic: 'rust-basics',
    difficulty: 'intermediate',
    duration: 60,
    content: 'Iterators are a key Rust pattern. Learn about iterator adapters (map, filter, fold), lazy evaluation, and how to write functional-style code. Iterators are zero-cost abstractions.',
    codeExamples: [
      {
        id: 'iterator-methods',
        language: 'rust',
        title: 'Iterator Adapters',
        code: 'fn main() {\n    let v = vec![1, 2, 3, 4, 5];\n    \n    // Using iterators\n    let doubled: Vec<i32> = v.iter().map(|x| x * 2).collect();\n    println!("{:?}", doubled);\n    \n    let sum: i32 = v.iter().filter(|&&x| x > 2).sum();\n    println!("Sum of > 2: {}", sum);\n}',
        description: 'Using map, filter, and other adapters',
      },
      {
        id: 'custom-iterator',
        language: 'rust',
        title: 'Implementing Iterator Trait',
        code: 'struct Counter {\n    count: u32,\n}\n\nimpl Iterator for Counter {\n    type Item = u32;\n    fn next(&mut self) -> Option<Self::Item> {\n        if self.count < 5 {\n            self.count += 1;\n            Some(self.count)\n        } else {\n            None\n        }\n    }\n}',
        description: 'Creating custom iterator implementations',
      },
    ],
  },

  {
    id: 'polymorphism',
    title: 'Polymorphism in Rust',
    description: 'Explore static dispatch (generics) vs dynamic dispatch (trait objects).',
    topic: 'oop-patterns',
    difficulty: 'intermediate',
    duration: 65,
    content: 'Rust supports two forms of polymorphism: static dispatch through generics (monomorphization) and dynamic dispatch through trait objects. Learn when to use each approach and their trade-offs.',
    codeExamples: [
      {
        id: 'static-dispatch',
        language: 'rust',
        title: 'Static Dispatch with Generics',
        code: 'trait Animal {\n    fn sound(&self) -> &str;\n}\n\nstruct Dog;\nimpl Animal for Dog {\n    fn sound(&self) -> &str { "Woof" }\n}\n\nfn make_sound<T: Animal>(animal: &T) {\n    println!("{}", animal.sound());\n}\n\nfn main() {\n    let dog = Dog;\n    make_sound(&dog);\n}',
        description: 'Zero-cost polymorphism with generics',
      },
      {
        id: 'dynamic-dispatch',
        language: 'rust',
        title: 'Dynamic Dispatch with Trait Objects',
        code: 'trait Animal {\n    fn sound(&self) -> &str;\n}\n\nstruct Dog;\nstruct Cat;\n\nimpl Animal for Dog {\n    fn sound(&self) -> &str { "Woof" }\n}\n\nimpl Animal for Cat {\n    fn sound(&self) -> &str { "Meow" }\n}\n\nfn main() {\n    let animals: Vec<Box<dyn Animal>> = vec![Box::new(Dog), Box::new(Cat)];\n    for animal in animals {\n        println!("{}", animal.sound());\n    }\n}',
        description: 'Runtime polymorphism with trait objects',
      },
    ],
  },

  {
    id: 'closures',
    title: 'Closures and Function Pointers',
    description: 'Master closures, their captures, and function pointer types.',
    topic: 'rust-basics',
    difficulty: 'intermediate',
    duration: 55,
    content: 'Closures are anonymous functions that can capture variables from their environment. Learn about Fn, FnMut, and FnOnce traits, closure captures, and when to use function pointers instead.',
    codeExamples: [
      {
        id: 'closure-captures',
        language: 'rust',
        title: 'Closure Captures',
        code: 'fn main() {\n    let x = 4;\n    \n    // Immutable borrow\n    let equal_to_x = |z| z == x;\n    \n    // Mutable borrow\n    let mut y = vec![1, 2, 3];\n    let mut push_y = || y.push(4);\n    push_y();\n    \n    // Takes ownership\n    let owns_x = move || println!("{}", x);\n}',
        description: 'Understanding closure capture modes',
      },
      {
        id: 'higher-order-functions',
        language: 'rust',
        title: 'Higher-Order Functions',
        code: 'fn apply<F>(f: F, value: i32) -> i32\nwhere\n    F: Fn(i32) -> i32,\n{\n    f(value)\n}\n\nfn main() {\n    let result = apply(|x| x * 2, 5);\n    println!("Result: {}", result);\n}',
        description: 'Functions that take function arguments',
      },
    ],
  },

  {
    id: 'testing',
    title: 'Testing in Rust',
    description: 'Write unit tests, integration tests, and documentation tests.',
    topic: 'rust-basics',
    difficulty: 'intermediate',
    duration: 50,
    content: 'Rust has built-in testing infrastructure. Learn how to write unit tests with the test attribute, integration tests in separate files, and documentation tests in comments.',
    codeExamples: [
      {
        id: 'unit-tests',
        language: 'rust',
        title: 'Unit Tests',
        code: 'fn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n    \n    #[test]\n    fn test_add() {\n        assert_eq!(add(2, 2), 4);\n    }\n    \n    #[test]\n    #[should_panic]\n    fn test_panic() {\n        panic!("Expected panic");\n    }\n}',
        description: 'Writing unit tests',
      },
    ],
  },

  {
    id: 'smart-pointers',
    title: 'Smart Pointers',
    description: 'Learn about Box, Rc, Arc, and other smart pointer types.',
    topic: 'rust-basics',
    difficulty: 'advanced',
    duration: 70,
    content: 'Smart pointers are data structures that act like pointers but provide additional metadata and capabilities. Learn about Box for heap allocation, Rc for reference counting, and Arc for atomic reference counting.',
    codeExamples: [
      {
        id: 'box-type',
        language: 'rust',
        title: 'Using Box for Heap Allocation',
        code: 'fn main() {\n    let b = Box::new(5);\n    println!("b = {}", b);\n    \n    let list = Box::new(vec![1, 2, 3]);\n    println!("{:?}", list);\n    \n    // Useful for recursive types\n    type List = Box<Option<(i32, List)>>;\n}',
        description: 'Allocating values on the heap',
      },
      {
        id: 'rc-refcount',
        language: 'rust',
        title: 'Reference Counting with Rc',
        code: 'use std::rc::Rc;\n\nfn main() {\n    let a = Rc::new(5);\n    let b = Rc::clone(&a);\n    let c = Rc::clone(&a);\n    \n    println!("Strong count: {}", Rc::strong_count(&a));\n    \n    drop(b);\n    println!("After drop: {}", Rc::strong_count(&a));\n}',
        description: 'Sharing ownership with Rc',
      },
    ],
  },

  {
    id: 'memory-safety',
    title: 'Memory Safety Guarantees',
    description: 'Deep dive into how Rust prevents memory errors at compile time.',
    topic: 'rust-basics',
    difficulty: 'advanced',
    duration: 75,
    content: 'Rust\'s main selling point is memory safety without garbage collection. Learn how the type system, ownership rules, and borrow checker combine to prevent null pointers, buffer overflows, and data races.',
    codeExamples: [
      {
        id: 'preventing-dangling-refs',
        language: 'rust',
        title: 'Dangling Reference Prevention',
        code: 'fn main() {\n    // This won\'t compile!\n    // let r;\n    // {\n    //     let x = 5;\n    //     r = &x;  // Error: x doesn\'t live long enough\n    // }\n    // println!("{}", r);\n    \n    // Correct approach\n    let x = 5;\n    let r = &x;\n    println!("{}", r);\n}',
        description: 'Compiler prevents dangling references',
      },
    ],
  },

  {
    id: 'async-await',
    title: 'Async/Await and Concurrency',
    description: 'Master asynchronous programming with async/await and futures.',
    topic: 'rust-basics',
    difficulty: 'advanced',
    duration: 80,
    content: 'Rust provides powerful async/await syntax for writing concurrent code without callbacks. Learn about futures, async functions, await syntax, and how to handle multiple concurrent tasks efficiently.',
    codeExamples: [
      {
        id: 'async-function',
        language: 'rust',
        title: 'Basic Async Function',
        code: 'async fn fetch_data() -> String {\n    // Simulate async operation\n    "Data loaded".to_string()\n}\n\n#[tokio::main]\nasync fn main() {\n    let data = fetch_data().await;\n    println!("{}", data);\n}',
        description: 'Writing async functions with await',
      },
      {
        id: 'concurrent-tasks',
        language: 'rust',
        title: 'Running Concurrent Tasks',
        code: 'use tokio::task;\n\n#[tokio::main]\nasync fn main() {\n    let t1 = task::spawn(async { 1 + 2 });\n    let t2 = task::spawn(async { 5 * 5 });\n    \n    let r1 = t1.await.unwrap();\n    let r2 = t2.await.unwrap();\n    \n    println!("Results: {}, {}", r1, r2);\n}',
        description: 'Spawning and managing concurrent tasks',
      },
    ],
  },

  {
    id: 'macros',
    title: 'Declarative Macros',
    description: 'Write reusable code with Rust macros and metaprogramming.',
    topic: 'rust-basics',
    difficulty: 'advanced',
    duration: 70,
    content: 'Macros are a powerful metaprogramming feature in Rust. Learn about declarative macros (macro_rules!), how to write domain-specific languages, and when to use macros versus generics.',
    codeExamples: [
      {
        id: 'simple-macro',
        language: 'rust',
        title: 'Creating Simple Macros',
        code: 'macro_rules! say_hello {\n    () => {\n        println!("Hello!");\n    };\n    ($name:expr) => {\n        println!("Hello, {}!", $name);\n    };\n}\n\nfn main() {\n    say_hello!();\n    say_hello!("Rust");\n}',
        description: 'Writing basic declarative macros',
      },
    ],
  },

  {
    id: 'lifetime-management',
    title: 'Lifetime Management',
    description: 'Master Rust lifetimes to prevent dangling references and manage memory.',
    topic: 'rust-basics',
    difficulty: 'advanced',
    duration: 75,
    content: 'Lifetimes are Rust\'s way of ensuring memory safety without garbage collection. Learn about lifetime annotations, lifetime elision, and how to write APIs with proper lifetime bounds.',
    codeExamples: [
      {
        id: 'lifetime-annotations',
        language: 'rust',
        title: 'Lifetime Annotations',
        code: 'fn longest<\'a>(x: &\'a str, y: &\'a str) -> &\'a str {\n    if x.len() > y.len() {\n        x\n    } else {\n        y\n    }\n}\n\nfn main() {\n    let s1 = "long string";\n    let s2 = "short";\n    let result = longest(s1, s2);\n    println!("{}", result);\n}',
        description: 'Using lifetime annotations in functions',
      },
    ],
  },

  {
    id: 'design-patterns',
    title: 'Rust Design Patterns',
    description: 'Learn common design patterns specific to Rust and systems programming.',
    topic: 'oop-patterns',
    difficulty: 'advanced',
    duration: 90,
    content: 'Design patterns provide solutions to common problems. Learn about Rust-specific patterns like RAII, interior mutability, builder pattern, type state pattern, and how they solve real-world problems.',
    codeExamples: [
      {
        id: 'builder-pattern',
        language: 'rust',
        title: 'Builder Pattern',
        code: 'struct Person {\n    name: String,\n    age: u32,\n    email: Option<String>,\n}\n\nstruct PersonBuilder {\n    name: String,\n    age: u32,\n    email: Option<String>,\n}\n\nimpl PersonBuilder {\n    fn new(name: String) -> Self {\n        PersonBuilder { name, age: 0, email: None }\n    }\n    \n    fn age(mut self, age: u32) -> Self {\n        self.age = age;\n        self\n    }\n    \n    fn email(mut self, email: String) -> Self {\n        self.email = Some(email);\n        self\n    }\n    \n    fn build(self) -> Person {\n        Person { name: self.name, age: self.age, email: self.email }\n    }\n}',
        description: 'Implementing the builder pattern',
      },
      {
        id: 'raii-pattern',
        language: 'rust',
        title: 'RAII Pattern',
        code: 'struct Resource;\n\nimpl Resource {\n    fn new() -> Self {\n        println!("Resource acquired");\n        Resource\n    }\n}\n\nimpl Drop for Resource {\n    fn drop(&mut self) {\n        println!("Resource released");\n    }\n}\n\nfn main() {\n    let _r = Resource::new();\n    println!("Resource in use");\n}  // Resource automatically dropped here',
        description: 'Resource Acquisition Is Initialization (RAII)',
      },
    ],
  },

  {
    id: 'unsafe-rust',
    title: 'Unsafe Rust',
    description: 'When and how to use unsafe Rust for performance-critical code.',
    topic: 'rust-basics',
    difficulty: 'advanced',
    duration: 85,
    content: 'Sometimes safe Rust isn\'t enough for performance or hardware requirements. Learn when unsafe is needed, how to use unsafe blocks, raw pointers, and how to maintain safety invariants.',
    codeExamples: [
      {
        id: 'raw-pointers',
        language: 'rust',
        title: 'Using Raw Pointers',
        code: 'fn main() {\n    let mut x = 5;\n    let raw_ptr = &mut x as *mut i32;\n    \n    unsafe {\n        *raw_ptr += 1;\n        println!("Value: {}", *raw_ptr);\n    }\n    \n    println!("x is now: {}", x);\n}',
        description: 'Working with raw pointers safely',
      },
    ],
  },

  {
    id: 'web-frameworks',
    title: 'Web Frameworks: Actix-web',
    description: 'Build fast web applications with Actix-web framework.',
    topic: 'embedded-systems',
    difficulty: 'intermediate',
    duration: 70,
    content: 'Actix-web is a high-performance async web framework. Learn about routing, handlers, middleware, extractors, and how to build RESTful APIs.',
    codeExamples: [
      {
        id: 'actix-setup',
        language: 'rust',
        title: 'Basic Actix-web Server',
        code: 'use actix_web::{web, App, HttpServer, HttpResponse};\n\nasync fn hello() -> HttpResponse {\n    HttpResponse::Ok().body("Hello, World!")\n}\n\n#[actix_web::main]\nasync fn main() -> std::io::Result<()> {\n    HttpServer::new(|| {\n        App::new()\n            .route("/", web::get().to(hello))\n    })\n    .bind("127.0.0.1:8080")?\n    .run()\n    .await\n}',
        description: 'Creating a simple web server',
      },
    ],
  },

  {
    id: 'parallel-programming',
    title: 'Parallel Programming',
    description: 'Use threads and channels for parallel computation.',
    topic: 'rust-basics',
    difficulty: 'intermediate',
    duration: 65,
    content: 'Rust makes it easy to write correct concurrent and parallel code. Learn about threads, message passing with channels, thread safety guarantees, and the Send and Sync traits.',
    codeExamples: [
      {
        id: 'threading',
        language: 'rust',
        title: 'Thread Spawning',
        code: 'use std::thread;\nuse std::time::Duration;\n\nfn main() {\n    let handles: Vec<_> = (0..5).map(|i| {\n        thread::spawn(move || {\n            println!("Thread {}", i);\n            thread::sleep(Duration::from_millis(100));\n        })\n    }).collect();\n    \n    for handle in handles {\n        handle.join().unwrap();\n    }\n}',
        description: 'Spawning and managing threads',
      },
      {
        id: 'channels',
        language: 'rust',
        title: 'Message Passing with Channels',
        code: 'use std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    \n    thread::spawn(move || {\n        tx.send(42).unwrap();\n    });\n    \n    let received = rx.recv().unwrap();\n    println!("Received: {}", received);\n}',
        description: 'Using channels for inter-thread communication',
      },
    ],
  },

  {
    id: 'error-handling-advanced',
    title: 'Advanced Error Handling',
    description: 'Master error handling patterns and custom error types.',
    topic: 'rust-basics',
    difficulty: 'intermediate',
    duration: 60,
    content: 'Effective error handling is crucial for production code. Learn about custom error types, error propagation, the anyhow and thiserror crates, and best practices.',
    codeExamples: [
      {
        id: 'custom-errors',
        language: 'rust',
        title: 'Custom Error Types',
        code: 'use std::fmt;\n\n#[derive(Debug)]\nenum MyError {\n    NotFound,\n    InvalidInput(String),\n}\n\nimpl fmt::Display for MyError {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        match self {\n            MyError::NotFound => write!(f, "Not found"),\n            MyError::InvalidInput(msg) => write!(f, "Invalid: {}", msg),\n        }\n    }\n}\n\nimpl std::error::Error for MyError {}',
        description: 'Creating custom error types',
      },
    ],
  },

  {
    id: 'performance-optimization',
    title: 'Performance Optimization',
    description: 'Optimize Rust code for speed and memory efficiency.',
    topic: 'rust-basics',
    difficulty: 'advanced',
    duration: 75,
    content: 'Rust is fast by default, but you can make it even faster. Learn about profiling tools, optimization techniques, SIMD, and avoiding common performance pitfalls.',
    codeExamples: [
      {
        id: 'optimization-tips',
        language: 'rust',
        title: 'Performance Tips',
        code: '// Use references to avoid copying\nfn process(v: &[u32]) -> u32 {\n    v.iter().sum()\n}\n\n// Use iterators instead of loops\nlet doubled: Vec<_> = (0..1000).map(|x| x * 2).collect();\n\n// Avoid unnecessary allocations\nlet mut vec = Vec::with_capacity(100);\nfor i in 0..100 {\n    vec.push(i);\n}',
        description: 'Rust performance best practices',
      },
    ],
  },
]
