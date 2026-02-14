import type { ToolGuide } from "../types";

export const python: ToolGuide = {
  id: "python",
  name: "Python",
  description: "简洁优雅的通用编程语言",
  icon: "🐍",
  tags: ["编程语言", "后端", "数据科学"],
  officialUrl: "https://www.python.org",
  sections: [
    {
      title: "安装",
      codes: [
        { label: "通过 Scoop", code: "scoop install python" },
        { label: "通过 winget", code: "winget install Python.Python.3.12" },
      ],
      notes: ["安装后确认 python 和 pip 都在 PATH 中"],
    },
    {
      title: "验证安装",
      codes: [
        { code: "python --version" },
        { code: "pip --version" },
      ],
    },
    {
      title: "虚拟环境",
      description: "项目隔离依赖，避免全局污染",
      codes: [
        { label: "创建虚拟环境", code: "python -m venv .venv" },
        { label: "激活 (PowerShell)", code: ".venv\\Scripts\\Activate.ps1" },
        { label: "激活 (CMD)", code: ".venv\\Scripts\\activate.bat" },
        { label: "退出虚拟环境", code: "deactivate" },
      ],
    },
    {
      title: "pip 常用命令",
      codes: [
        { label: "安装包", code: "pip install <pkg>" },
        { label: "安装指定版本", code: "pip install <pkg>==1.0.0" },
        { label: "从文件安装", code: "pip install -r requirements.txt" },
        { label: "导出依赖", code: "pip freeze > requirements.txt" },
        { label: "卸载包", code: "pip uninstall <pkg>" },
        { label: "查看已安装", code: "pip list" },
        { label: "升级包", code: "pip install --upgrade <pkg>" },
      ],
    },
    {
      title: "镜像配置",
      description: "国内用户可配置清华镜像加速",
      codes: [
        {
          label: "临时使用",
          code: "pip install <pkg> -i https://pypi.tuna.tsinghua.edu.cn/simple",
        },
        {
          label: "永久配置",
          code: "pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple",
        },
      ],
    },
    {
      title: "uv (推荐的现代工具)",
      description: "Rust 编写的超快 Python 包管理器",
      codes: [
        { label: "安装 uv", code: "scoop install uv" },
        { label: "创建项目", code: "uv init my-project" },
        { label: "添加依赖", code: "uv add <pkg>" },
        { label: "运行脚本", code: "uv run python script.py" },
        { label: "同步依赖", code: "uv sync" },
      ],
    },
  ],
};
