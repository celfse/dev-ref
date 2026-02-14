import type { ToolGuide } from "../types";

export const redis: ToolGuide = {
  id: "redis",
  name: "Redis",
  description: "高性能内存键值数据库，常用于缓存、会话管理和消息队列",
  icon: "🔴",
  tags: ["数据库", "缓存", "后端"],
  officialUrl: "https://redis.io",
  sections: [
    {
      title: "安装",
      codes: [
        { label: "通过 Scoop", code: "scoop install redis" },
        { label: "Ubuntu / Debian", code: "sudo apt update && sudo apt install redis-server" },
        { label: "通过 Docker", code: "docker run -d --name redis -p 6379:6379 redis:7" },
      ],
      notes: [
        "Windows 原生版不再官方维护，推荐使用 Docker 或 WSL",
      ],
    },
    {
      title: "服务管理",
      codes: [
        { label: "启动（前台）", code: "redis-server" },
        { label: "启动（指定配置）", code: "redis-server /path/to/redis.conf" },
        { label: "Linux systemd", code: "sudo systemctl start redis\nsudo systemctl enable redis" },
      ],
    },
    {
      title: "连接",
      codes: [
        { label: "本地连接", code: "redis-cli" },
        { label: "远程连接", code: "redis-cli -h <host> -p 6379 -a <password>" },
        { label: "测试连接", code: "redis-cli ping" },
      ],
    },
    {
      title: "常用命令",
      codes: [
        { label: "字符串操作", code: "SET key value\nGET key\nSET key value EX 60  # 60 秒过期" },
        { label: "哈希操作", code: "HSET user name \"Alice\"\nHGET user name\nHGETALL user" },
        { label: "列表操作", code: "LPUSH list item1 item2\nLRANGE list 0 -1" },
        { label: "集合操作", code: "SADD set member1 member2\nSMEMBERS set" },
      ],
    },
    {
      title: "管理命令",
      codes: [
        { label: "查看所有键", code: "KEYS *" },
        { label: "删除键", code: "DEL key" },
        { label: "查看键的过期时间", code: "TTL key" },
        { label: "查看数据库信息", code: "INFO" },
        { label: "清空当前数据库", code: "FLUSHDB" },
        { label: "查看内存使用", code: "INFO memory" },
      ],
    },
  ],
};
