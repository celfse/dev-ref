import type { ToolGuide } from "../types";

export const typescript: ToolGuide = {
  id: "typescript",
  name: "TypeScript",
  description: "JavaScript 的超集，添加静态类型检查",
  icon: "🔷",
  tags: ["javascript", "编程语言", "类型系统"],
  officialUrl: "https://www.typescriptlang.org",
  sections: [
    {
      title: "安装",
      codes: [
        { label: "全局安装", code: "npm install -g typescript" },
        { label: "项目安装", code: "npm install -D typescript" },
      ],
    },
    {
      title: "验证安装",
      codes: [{ code: "tsc --version" }],
    },
    {
      title: "初始化项目",
      codes: [
        { label: "生成 tsconfig.json", code: "tsc --init" },
      ],
    },
    {
      title: "编译与运行",
      codes: [
        { label: "编译单个文件", code: "tsc file.ts" },
        { label: "编译整个项目", code: "tsc" },
        { label: "监听模式", code: "tsc --watch" },
        { label: "直接运行 TS (Bun)", code: "bun run file.ts" },
        { label: "直接运行 TS (tsx)", code: "npx tsx file.ts" },
      ],
    },
    {
      title: "常用 tsconfig 选项",
      codes: [
        {
          label: "推荐的严格配置",
          code: '{\n  "compilerOptions": {\n    "target": "ES2022",\n    "module": "ESNext",\n    "moduleResolution": "bundler",\n    "strict": true,\n    "esModuleInterop": true,\n    "skipLibCheck": true,\n    "forceConsistentCasingInFileNames": true,\n    "resolveJsonModule": true,\n    "isolatedModules": true,\n    "noEmit": true\n  },\n  "include": ["src"]\n}',
        },
      ],
    },
    {
      title: "常用类型技巧",
      codes: [
        { label: "类型断言", code: "const el = document.getElementById('app') as HTMLDivElement" },
        { label: "联合类型", code: "type Status = 'loading' | 'success' | 'error'" },
        { label: "泛型函数", code: "function identity<T>(arg: T): T { return arg }" },
        { label: "Partial（可选）", code: "type Draft = Partial<FullType>" },
        { label: "Pick（选取）", code: "type NameOnly = Pick<User, 'name' | 'email'>" },
        { label: "Omit（排除）", code: "type NoId = Omit<User, 'id'>" },
        { label: "Record", code: "type Dict = Record<string, number>" },
      ],
    },
  ],
};
