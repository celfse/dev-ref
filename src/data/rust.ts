import type { ToolGuide } from "../types";

export const rust: ToolGuide = {
  id: "rust",
  name: "Rust / Cargo",
  description: "高性能、内存安全的系统编程语言，Cargo 是其官方构建工具和包管理器",
  icon: "🦀",
  tags: ["编程语言", "系统开发", "命令行"],
  officialUrl: "https://www.rust-lang.org",
  sections: [
    {
      title: "安装",
      codes: [
        { label: "官方安装（推荐）", code: "curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh" },
        { label: "通过 Scoop（Windows）", code: "scoop install rustup" },
        { label: "通过 winget", code: "winget install Rustlang.Rustup" },
      ],
      notes: [
        "安装 rustup 后会自动安装 rustc、cargo 和 rust-std",
      ],
    },
    {
      title: "验证安装",
      codes: [
        { label: "Rust 编译器版本", code: "rustc --version" },
        { label: "Cargo 版本", code: "cargo --version" },
        { label: "Rustup 版本", code: "rustup --version" },
      ],
    },
    {
      title: "版本管理",
      codes: [
        { label: "更新 Rust", code: "rustup update" },
        { label: "安装 nightly 版", code: "rustup install nightly" },
        { label: "切换默认版本", code: "rustup default stable" },
        { label: "查看已安装的工具链", code: "rustup toolchain list" },
      ],
    },
    {
      title: "Cargo 项目管理",
      codes: [
        { label: "创建新项目", code: "cargo new my-project" },
        { label: "创建库项目", code: "cargo new my-lib --lib" },
        { label: "构建项目", code: "cargo build" },
        { label: "构建发布版", code: "cargo build --release" },
        { label: "运行项目", code: "cargo run" },
        { label: "运行测试", code: "cargo test" },
        { label: "代码检查", code: "cargo check" },
      ],
    },
    {
      title: "依赖管理",
      codes: [
        { label: "添加依赖", code: "cargo add <crate>" },
        { label: "添加开发依赖", code: "cargo add --dev <crate>" },
        { label: "移除依赖", code: "cargo remove <crate>" },
        { label: "更新依赖", code: "cargo update" },
        { label: "搜索 crate", code: "cargo search <keyword>" },
      ],
    },
    {
      title: "常用工具",
      codes: [
        { label: "格式化代码", code: "cargo fmt" },
        { label: "代码 Lint", code: "cargo clippy" },
        { label: "生成文档", code: "cargo doc --open" },
        { label: "安装全局工具", code: "cargo install <crate>" },
      ],
    },
  ],
};
