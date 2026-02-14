import type { ToolGuide } from "../types";

export const git: ToolGuide = {
  id: "git",
  name: "Git",
  description: "分布式版本控制系统",
  icon: "🔀",
  tags: ["版本控制", "开发工具"],
  officialUrl: "https://git-scm.com",
  sections: [
    {
      title: "安装",
      codes: [
        { label: "通过 Scoop", code: "scoop install git" },
        { label: "通过 winget", code: "winget install Git.Git" },
      ],
    },
    {
      title: "初始配置",
      codes: [
        {
          label: "设置用户名和邮箱",
          code: 'git config --global user.name "Your Name"\ngit config --global user.email "you@example.com"',
        },
        {
          label: "查看配置",
          code: "git config --list",
        },
      ],
    },
    {
      title: "常用命令",
      codes: [
        { label: "克隆仓库", code: "git clone <url>" },
        { label: "查看状态", code: "git status" },
        { label: "暂存更改", code: "git add .  # 或 git add <file>" },
        { label: "提交", code: 'git commit -m "message"' },
        { label: "推送", code: "git push origin main" },
        { label: "拉取", code: "git pull" },
        { label: "查看日志", code: "git log --oneline -10" },
        { label: "创建分支", code: "git checkout -b <branch>" },
        { label: "切换分支", code: "git checkout <branch>" },
        { label: "合并分支", code: "git merge <branch>" },
      ],
    },
    {
      title: "撤销操作",
      codes: [
        { label: "撤销工作区修改", code: "git checkout -- <file>" },
        { label: "取消暂存", code: "git reset HEAD <file>" },
        { label: "回退到某次提交", code: "git reset --hard <commit>" },
        { label: "修改上次提交", code: "git commit --amend" },
      ],
    },
    {
      title: "SSH 密钥配置",
      codes: [
        {
          label: "生成 SSH 密钥",
          code: 'ssh-keygen -t ed25519 -C "you@example.com"',
        },
        {
          label: "查看公钥（复制到 GitHub/GitLab）",
          code: "cat ~/.ssh/id_ed25519.pub",
        },
      ],
    },
  ],
};
