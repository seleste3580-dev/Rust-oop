import { Resource } from './types'

export const resources: Resource[] = [
  // Rust Documentation
  {
    id: 'rust-book',
    title: 'The Rust Programming Language',
    type: 'book',
    url: 'https://doc.rust-lang.org/book/',
    description: 'The official Rust book - comprehensive guide from the Rust team',
    topic: 'rust-basics',
  },
  {
    id: 'rust-docs',
    title: 'Standard Library Documentation',
    type: 'documentation',
    url: 'https://doc.rust-lang.org/std/',
    description: 'Official Rust standard library documentation',
    topic: 'rust-basics',
  },
  {
    id: 'rustlings',
    title: 'Rustlings',
    type: 'course',
    url: 'https://github.com/rust-lang/rustlings',
    description: 'Small exercises to get you used to reading and writing Rust code',
    topic: 'rust-basics',
  },

  // OOP Resources
  {
    id: 'design-patterns-rust',
    title: 'Rust Design Patterns',
    type: 'documentation',
    url: 'https://rust-lang.github.io/api-guidelines/',
    description: 'API guidelines and design patterns for Rust',
    topic: 'oop-patterns',
  },
  {
    id: 'refactoring',
    title: 'Refactoring: Improving the Design of Existing Code',
    type: 'book',
    url: 'https://refactoring.guru/refactoring',
    description: 'Classic refactoring techniques applicable to Rust',
    topic: 'oop-patterns',
  },

  // Embedded Systems
  {
    id: 'embedded-rust',
    title: 'The Embedded Rust Book',
    type: 'book',
    url: 'https://rust-embedded.github.io/book/',
    description: 'Comprehensive guide to embedded systems programming in Rust',
    topic: 'embedded-systems',
  },
  {
    id: 'probe-run',
    title: 'Probe Run',
    type: 'tool',
    url: 'https://github.com/knurling-rs/probe-run',
    description: 'Run embedded Rust on microcontrollers with easy debugging',
    topic: 'embedded-systems',
  },
  {
    id: 'stm32-hal',
    title: 'STM32 HAL',
    type: 'tool',
    url: 'https://github.com/stm32-rs/stm32f4xx-hal',
    description: 'Hardware Abstraction Layer for STM32 microcontrollers',
    topic: 'embedded-systems',
  },
  {
    id: 'rtic',
    title: 'RTIC - Real-Time Interrupt-driven Concurrency',
    type: 'tool',
    url: 'https://rtic.rs/',
    description: 'Framework for building real-time systems in Rust',
    topic: 'embedded-systems',
  },

  // General Tools
  {
    id: 'cargo',
    title: 'Cargo - Rust Package Manager',
    type: 'tool',
    url: 'https://doc.rust-lang.org/cargo/',
    description: 'Official Rust package manager and build system',
  },
  {
    id: 'clippy',
    title: 'Clippy - Rust Linter',
    type: 'tool',
    url: 'https://github.com/rust-lang/rust-clippy',
    description: 'Catch common mistakes and improve your Rust code',
  },
  {
    id: 'rust-playground',
    title: 'Rust Playground',
    type: 'tool',
    url: 'https://play.rust-lang.org/',
    description: 'Online environment to write and run Rust code',
  },
]
