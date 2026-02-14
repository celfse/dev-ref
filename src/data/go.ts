import type { ToolGuide } from "../types";

export const golang: ToolGuide = {
  id: "go",
  name: "Go",
  description: "Google 开发的编译型编程语言，以简洁、高并发和快速编译著称",
  icon: "🐹",
  tags: ["编程语言", "后端", "命令行"],
  officialUrl: "https://go.dev",
  sections: [
    {
      title: "安装",
      codes: [
        { label: "通过 Scoop", code: "scoop install go" },
        { label: "通过 winget", code: "winget install GoLang.Go" },
        { label: "Ubuntu / Debian", code: "sudo apt update && sudo apt install golang-go" },
        { label: "通过 Homebrew", code: "brew install go" },
      ],
    },
    {
      title: "验证安装",
      codes: [
        { code: "go version" },
        { label: "查看环境变量", code: "go env" },
      ],
    },
    {
      title: "模块管理",
      codes: [
        { label: "初始化模块", code: "go mod init <module-name>" },
        { label: "添加依赖", code: "go get <package>" },
        { label: "整理依赖", code: "go mod tidy" },
        { label: "下载依赖", code: "go mod download" },
        { label: "查看依赖", code: "go list -m all" },
      ],
    },
    {
      title: "构建与运行",
      codes: [
        { label: "运行文件", code: "go run main.go" },
        { label: "编译项目", code: "go build" },
        { label: "编译并指定输出", code: "go build -o app.exe" },
        { label: "安装到 GOPATH/bin", code: "go install" },
        { label: "交叉编译", code: "GOOS=linux GOARCH=amd64 go build -o app" },
      ],
    },
    {
      title: "测试",
      codes: [
        { label: "运行测试", code: "go test ./..." },
        { label: "带覆盖率", code: "go test -cover ./..." },
        { label: "生成覆盖率报告", code: "go test -coverprofile=coverage.out ./...\ngo tool cover -html=coverage.out" },
        { label: "基准测试", code: "go test -bench=. ./..." },
      ],
    },
    {
      title: "常用工具",
      codes: [
        { label: "格式化代码", code: "go fmt ./..." },
        { label: "代码检查", code: "go vet ./..." },
        { label: "生成文档服务", code: "go doc -http=:6060" },
      ],
    },
    {
      title: "代理设置",
      description: "国内加速 Go 模块下载",
      codes: [
        { label: "设置 GOPROXY", code: "go env -w GOPROXY=https://goproxy.cn,direct" },
        { label: "恢复默认", code: "go env -w GOPROXY=https://proxy.golang.org,direct" },
      ],
    },
  ],
};
