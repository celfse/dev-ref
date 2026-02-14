import type { ToolGuide } from "../types";

export const docker: ToolGuide = {
  id: "docker",
  name: "Docker",
  description: "容器化平台，打包、分发和运行应用",
  icon: "🐳",
  tags: ["容器", "DevOps", "部署"],
  officialUrl: "https://www.docker.com",
  sections: [
    {
      title: "安装",
      codes: [
        { label: "通过 winget", code: "winget install Docker.DockerDesktop" },
        { label: "通过 Scoop", code: "scoop install docker" },
      ],
      notes: [
        "Docker Desktop 需要启用 WSL 2 或 Hyper-V",
        "安装后需注销或重启",
      ],
    },
    {
      title: "验证安装",
      codes: [
        { code: "docker --version" },
        { code: "docker compose version" },
        { label: "运行测试容器", code: "docker run hello-world" },
      ],
    },
    {
      title: "镜像操作",
      codes: [
        { label: "搜索镜像", code: "docker search <image>" },
        { label: "拉取镜像", code: "docker pull <image>:<tag>" },
        { label: "列出本地镜像", code: "docker images" },
        { label: "删除镜像", code: "docker rmi <image>" },
        { label: "构建镜像", code: "docker build -t <name>:<tag> ." },
      ],
    },
    {
      title: "容器操作",
      codes: [
        { label: "运行容器", code: "docker run -d --name <name> -p 8080:80 <image>" },
        { label: "列出运行中容器", code: "docker ps" },
        { label: "列出所有容器", code: "docker ps -a" },
        { label: "停止容器", code: "docker stop <container>" },
        { label: "启动已停止容器", code: "docker start <container>" },
        { label: "删除容器", code: "docker rm <container>" },
        { label: "查看日志", code: "docker logs -f <container>" },
        { label: "进入容器", code: "docker exec -it <container> /bin/sh" },
      ],
    },
    {
      title: "Docker Compose",
      codes: [
        { label: "启动服务", code: "docker compose up -d" },
        { label: "停止服务", code: "docker compose down" },
        { label: "查看日志", code: "docker compose logs -f" },
        { label: "重建并启动", code: "docker compose up -d --build" },
      ],
    },
    {
      title: "清理",
      codes: [
        { label: "删除所有停止的容器", code: "docker container prune" },
        { label: "删除未使用的镜像", code: "docker image prune" },
        { label: "删除所有未使用资源", code: "docker system prune -a" },
        { label: "查看磁盘占用", code: "docker system df" },
      ],
    },
    {
      title: "镜像加速",
      description: "国内用户可配置镜像加速器",
      codes: [
        {
          label: "编辑 Docker Desktop 配置 (Settings → Docker Engine)",
          code: '{\n  "registry-mirrors": [\n    "https://mirror.ccs.tencentyun.com"\n  ]\n}',
        },
      ],
    },
  ],
};
