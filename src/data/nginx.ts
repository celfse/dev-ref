import type { ToolGuide } from "../types";

export const nginx: ToolGuide = {
  id: "nginx",
  name: "Nginx",
  description: "高性能 HTTP 服务器和反向代理，也可用作负载均衡器",
  icon: "🌐",
  tags: ["服务器", "反向代理", "部署"],
  officialUrl: "https://nginx.org",
  sections: [
    {
      title: "Windows 安装",
      codes: [
        { label: "通过 Scoop", code: "scoop install nginx" },
        { label: "通过 winget", code: "winget install Nginx.Nginx" },
      ],
    },
    {
      title: "Linux 安装",
      codes: [
        { label: "Ubuntu / Debian", code: "sudo apt update && sudo apt install nginx" },
        { label: "CentOS / RHEL", code: "sudo yum install nginx" },
      ],
    },
    {
      title: "服务管理",
      codes: [
        { label: "启动", code: "nginx" },
        { label: "停止", code: "nginx -s stop" },
        { label: "优雅停止", code: "nginx -s quit" },
        { label: "重新加载配置", code: "nginx -s reload" },
        { label: "检测配置语法", code: "nginx -t" },
      ],
    },
    {
      title: "Linux 下 systemd 管理",
      codes: [
        { label: "启动 / 停止 / 重启", code: "sudo systemctl start nginx\nsudo systemctl stop nginx\nsudo systemctl restart nginx" },
        { label: "设置开机自启", code: "sudo systemctl enable nginx" },
        { label: "查看状态", code: "sudo systemctl status nginx" },
      ],
    },
    {
      title: "常用配置模板",
      codes: [
        {
          label: "静态文件服务",
          code: "server {\n    listen 80;\n    server_name localhost;\n    root /path/to/site;\n    index index.html;\n}",
        },
        {
          label: "反向代理",
          code: "server {\n    listen 80;\n    server_name example.com;\n    location / {\n        proxy_pass http://127.0.0.1:3000;\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n    }\n}",
        },
      ],
    },
    {
      title: "常用路径",
      notes: [
        "配置文件：/etc/nginx/nginx.conf（Linux）",
        "站点配置：/etc/nginx/conf.d/ 或 sites-available/",
        "日志目录：/var/log/nginx/",
        "Windows 配置：安装目录/conf/nginx.conf",
      ],
    },
  ],
};
