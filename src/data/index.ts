import type { ToolGuide } from "../types";
import { scoop } from "./scoop";
import { bun } from "./bun";
import { powershell } from "./powershell";
import { git } from "./git";
import { nodejs } from "./nodejs";
import { docker } from "./docker";
import { vscode } from "./vscode";
import { python } from "./python";
import { pnpm } from "./pnpm";
import { npm } from "./npm";
import { fnm } from "./fnm";
import { winget } from "./winget";
import { nginx } from "./nginx";
import { curl } from "./curl";
import { mysql } from "./mysql";
import { postgresql } from "./postgresql";
import { redis } from "./redis";
import { rust } from "./rust";
import { golang } from "./go";
import { wsl } from "./wsl";
import { windowsTerminal } from "./windows-terminal";
import { typescript } from "./typescript";
import { ssh } from "./ssh";

export const guides: ToolGuide[] = [
  scoop,
  bun,
  powershell,
  git,
  nodejs,
  npm,
  pnpm,
  fnm,
  docker,
  vscode,
  python,
  winget,
  nginx,
  curl,
  mysql,
  postgresql,
  redis,
  rust,
  golang,
  wsl,
  windowsTerminal,
  typescript,
  ssh,
];
