import type { ToolGuide } from "../types";

export const mysql: ToolGuide = {
  id: "mysql",
  name: "MySQL",
  description: "最流行的开源关系型数据库，广泛用于 Web 应用",
  icon: "🐬",
  tags: ["数据库", "后端", "SQL"],
  officialUrl: "https://www.mysql.com",
  sections: [
    {
      title: "安装",
      codes: [
        { label: "通过 Scoop", code: "scoop install mysql" },
        { label: "通过 winget", code: "winget install Oracle.MySQL" },
        { label: "Ubuntu / Debian", code: "sudo apt update && sudo apt install mysql-server" },
        { label: "通过 Docker", code: "docker run -d --name mysql -e MYSQL_ROOT_PASSWORD=root -p 3306:3306 mysql:8" },
      ],
    },
    {
      title: "服务管理",
      codes: [
        { label: "启动服务（Windows）", code: "net start mysql" },
        { label: "停止服务（Windows）", code: "net stop mysql" },
        { label: "Linux systemd", code: "sudo systemctl start mysql\nsudo systemctl stop mysql\nsudo systemctl status mysql" },
      ],
    },
    {
      title: "连接与登录",
      codes: [
        { label: "以 root 登录", code: "mysql -u root -p" },
        { label: "连接远程数据库", code: "mysql -h <host> -P 3306 -u <user> -p" },
      ],
    },
    {
      title: "常用 SQL",
      codes: [
        { label: "查看所有数据库", code: "SHOW DATABASES;" },
        { label: "创建数据库", code: "CREATE DATABASE mydb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" },
        { label: "使用数据库", code: "USE mydb;" },
        { label: "查看所有表", code: "SHOW TABLES;" },
        { label: "查看表结构", code: "DESCRIBE table_name;" },
      ],
    },
    {
      title: "用户管理",
      codes: [
        { label: "创建用户", code: "CREATE USER 'user'@'%' IDENTIFIED BY 'password';" },
        { label: "授权", code: "GRANT ALL PRIVILEGES ON mydb.* TO 'user'@'%';\nFLUSH PRIVILEGES;" },
        { label: "查看用户", code: "SELECT user, host FROM mysql.user;" },
      ],
    },
    {
      title: "备份与恢复",
      codes: [
        { label: "导出数据库", code: "mysqldump -u root -p mydb > backup.sql" },
        { label: "导入数据库", code: "mysql -u root -p mydb < backup.sql" },
      ],
    },
  ],
};
