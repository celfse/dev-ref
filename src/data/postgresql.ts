import type { ToolGuide } from "../types";

export const postgresql: ToolGuide = {
  id: "postgresql",
  name: "PostgreSQL",
  description: "功能强大的开源对象关系型数据库，支持 JSON、全文搜索等高级特性",
  icon: "🐘",
  tags: ["数据库", "后端", "SQL"],
  officialUrl: "https://www.postgresql.org",
  sections: [
    {
      title: "安装",
      codes: [
        { label: "通过 Scoop", code: "scoop install postgresql" },
        { label: "通过 winget", code: "winget install PostgreSQL.PostgreSQL" },
        { label: "Ubuntu / Debian", code: "sudo apt update && sudo apt install postgresql postgresql-contrib" },
        { label: "通过 Docker", code: "docker run -d --name postgres -e POSTGRES_PASSWORD=postgres -p 5432:5432 postgres:16" },
      ],
    },
    {
      title: "服务管理",
      codes: [
        { label: "Linux systemd", code: "sudo systemctl start postgresql\nsudo systemctl stop postgresql\nsudo systemctl status postgresql" },
        { label: "Windows 服务", code: "net start postgresql-x64-16\nnet stop postgresql-x64-16" },
      ],
    },
    {
      title: "连接",
      codes: [
        { label: "以默认用户登录", code: "psql -U postgres" },
        { label: "连接指定数据库", code: "psql -h localhost -U <user> -d <dbname>" },
      ],
    },
    {
      title: "psql 常用命令",
      codes: [
        { label: "列出所有数据库", code: "\\l" },
        { label: "切换数据库", code: "\\c dbname" },
        { label: "列出所有表", code: "\\dt" },
        { label: "查看表结构", code: "\\d table_name" },
        { label: "退出", code: "\\q" },
      ],
    },
    {
      title: "常用 SQL",
      codes: [
        { label: "创建数据库", code: "CREATE DATABASE mydb;" },
        { label: "创建用户并授权", code: "CREATE USER myuser WITH PASSWORD 'password';\nGRANT ALL PRIVILEGES ON DATABASE mydb TO myuser;" },
        { label: "创建表", code: "CREATE TABLE users (\n  id SERIAL PRIMARY KEY,\n  name VARCHAR(100) NOT NULL,\n  email VARCHAR(255) UNIQUE,\n  created_at TIMESTAMP DEFAULT NOW()\n);" },
      ],
    },
    {
      title: "备份与恢复",
      codes: [
        { label: "导出", code: "pg_dump -U postgres mydb > backup.sql" },
        { label: "导入", code: "psql -U postgres mydb < backup.sql" },
        { label: "自定义格式备份（压缩）", code: "pg_dump -Fc -U postgres mydb > backup.dump\npg_restore -U postgres -d mydb backup.dump" },
      ],
    },
  ],
};
