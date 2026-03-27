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
]
