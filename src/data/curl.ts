import type { ToolGuide } from "../types";

export const curl: ToolGuide = {
  id: "curl",
  name: "curl",
  description: "命令行 HTTP 请求工具，支持多种协议，调试 API 必备",
  icon: "🔗",
  tags: ["网络", "命令行", "开发工具"],
  officialUrl: "https://curl.se",
  sections: [
    {
      title: "安装",
      description: "Windows 10+ 和大多数 Linux 发行版已自带 curl",
      codes: [
        { label: "检查是否已安装", code: "curl --version" },
        { label: "通过 Scoop 安装", code: "scoop install curl" },
      ],
    },
    {
      title: "GET 请求",
      codes: [
        { label: "基本 GET", code: "curl https://api.example.com/data" },
        { label: "显示响应头", code: "curl -i https://api.example.com/data" },
        { label: "只显示头信息", code: "curl -I https://api.example.com/data" },
        { label: "静默模式（隐藏进度条）", code: "curl -s https://api.example.com/data" },
      ],
    },
    {
      title: "POST 请求",
      codes: [
        {
          label: "发送 JSON",
          code: 'curl -X POST https://api.example.com/data \\\n  -H "Content-Type: application/json" \\\n  -d \'{"key": "value"}\'',
        },
        {
          label: "发送表单数据",
          code: "curl -X POST https://api.example.com/form \\\n  -d \"name=hello&value=world\"",
        },
      ],
    },
    {
      title: "认证与请求头",
      codes: [
        { label: "Bearer Token", code: 'curl -H "Authorization: Bearer <token>" https://api.example.com' },
        { label: "Basic Auth", code: "curl -u username:password https://api.example.com" },
        { label: "自定义请求头", code: 'curl -H "X-Custom: value" https://api.example.com' },
      ],
    },
    {
      title: "下载文件",
      codes: [
        { label: "保存为指定文件名", code: "curl -o file.zip https://example.com/file.zip" },
        { label: "使用远程文件名", code: "curl -O https://example.com/file.zip" },
        { label: "断点续传", code: "curl -C - -O https://example.com/large-file.zip" },
      ],
    },
    {
      title: "调试技巧",
      codes: [
        { label: "详细输出（调试）", code: "curl -v https://api.example.com" },
        { label: "跟随重定向", code: "curl -L https://example.com" },
        { label: "设置超时", code: "curl --connect-timeout 5 --max-time 10 https://api.example.com" },
        { label: "使用代理", code: "curl -x http://127.0.0.1:7890 https://api.example.com" },
      ],
    },
  ],
};
