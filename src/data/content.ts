export type Locale = 'en' | 'zh';

export interface CapabilityPoint {
  label: string;
  title: string;
  detail: string;
}

export interface CapabilityTab {
  id: string;
  label: string;
  heading: string;
  summary: string;
  points: CapabilityPoint[];
}

export interface WorkflowStep {
  num: string;
  title: string;
  detail: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    workflow: string;
    capabilities: string;
    orchestration: string;
    switchLabel: string;
    switchHref: string;
    githubCta: string;
  };
  hero: {
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    artworkAlt: string;
    cardEyebrow: string;
    cardVersion: string;
    cardItems: { label: string; status: string }[];
  };
  workflow: {
    heading: string;
    subtitle: string;
    bannerAlt: string;
    capsule: string;
    steps: WorkflowStep[];
  };
  capabilities: {
    tablistLabel: string;
    artworkAlt: string;
    tabs: CapabilityTab[];
  };
  statement: {
    heading: string;
    subtitle: string;
    cta: string;
    artworkAlt: string;
    cardEyebrow: string;
    cardTitle: string;
    enginesLabel: string;
    engines: string[];
    guardrail: string;
    metrics: { label: string; value: string }[];
  };
  closing: {
    heading: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    artworkAlt: string;
  };
  footer: {
    tagline: string;
    status: string;
    columns: {
      heading: string;
      links: { label: string; href: string; external?: boolean }[];
    }[];
    copyright: string;
  };
}

export const SITE_CONTENT: Record<Locale, SiteContent> = {
  en: {
    meta: {
      title: 'Railmark — Requirement-driven release, approval & Git workbench',
      description:
        'Local-first, requirement-driven delivery workbench uniting atomic teams, multi-Bot automation workflows, release planning, review/approval queues, and local Git branch verification.',
    },
    nav: {
      workflow: 'Workflow',
      capabilities: 'Capabilities',
      orchestration: 'Human + Bot',
      switchLabel: '中文',
      switchHref: '/zh/',
      githubCta: 'GitHub',
    },
    hero: {
      titleLine1: 'Requirements drive.',
      titleLine2: 'Humans sign off.',
      subtitle:
        'A local-first delivery workbench uniting atomic squads, multi-Bot workflows, release approvals, and Git branch checks.',
      primaryCta: 'Get Railmark',
      secondaryCta: 'View on GitHub',
      artworkAlt:
        'Layered cold-white gallery paper topographic contour relief with a precision cobalt blue branching rail',
      cardEyebrow: 'Release check',
      cardVersion: 'v0.4 · branch verified',
      cardItems: [
        { label: 'feat/handoff-audit', status: 'Synced' },
        { label: 'Working tree', status: 'Clean' },
        { label: 'Approval gate', status: 'Signed' },
      ],
    },
    workflow: {
      heading: 'One continuous rail from spec to release',
      subtitle:
        'Every requirement carries its context, Bot runs, review decisions, and Git branch state in a single handoff-ready record.',
      bannerAlt:
        'Overhead view of layered cold-white topographic paper contours connected by a thin cobalt blue line',
      capsule: 'Release Check · 4 stages verified',
      steps: [
        {
          num: '01',
          title: 'Requirement intake',
          detail: 'Parse DingTalk Docs, authenticated web tickets via Ego Lite, or pasted specs into structured issues.',
        },
        {
          num: '02',
          title: 'Atomic teams & Bots',
          detail: 'Compose flexible squads of human owners and pluggable CLI Bots on a visual @xyflow/react canvas.',
        },
        {
          num: '03',
          title: 'Review & approval',
          detail: 'Track review queues, Kanban state, release timelines, and traceable human sign-offs before merge.',
        },
        {
          num: '04',
          title: 'Isolated Git checks',
          detail: 'Run AI CLI tasks in isolated repo copies and catch branch drift or uncommitted work before shipping.',
        },
      ],
    },
    capabilities: {
      tablistLabel: 'Railmark core capabilities',
      artworkAlt:
        'Close-up macro photograph of stacked cold-white archival paper strata with a precision cobalt blue inner edge',
      tabs: [
        {
          id: 'requirements',
          label: 'Requirements',
          heading: 'Keep every decision attached to the requirement',
          summary:
            'Break releases into versions, requirements, and sub-issues while preserving discussion history, acceptance criteria, and handoff snapshots across role changes.',
          points: [
            {
              label: 'INTAKE',
              title: 'AI document parsing',
              detail: 'Ingest DingTalk Docs (dws), Ego Lite web sessions, or pasted briefs into draft fields.',
            },
            {
              label: 'TIMELINE',
              title: 'Versioned handoffs',
              detail: 'Track product confirmations, engineering receivers, and revision diffs per round.',
            },
            {
              label: 'BACKLOG',
              title: 'Queue, Kanban & Calendar',
              detail: 'Switch between priority review queues, status boards, and bi-weekly schedules.',
            },
            {
              label: 'MEMORY',
              title: 'Context stays portable',
              detail: 'Retain why a scope decision was made even when teammates or Bots rotate.',
            },
          ],
        },
        {
          id: 'bots',
          label: 'Teams & Bots',
          heading: 'Assemble squads and multi-engine Bots per task',
          summary:
            'Break rigid org silos with many-to-many squads combining human teammates, placeholder seats claimed via invite links, and configured CLI Bot actors.',
          points: [
            {
              label: 'ENGINES',
              title: 'Seven supported engines',
              detail: 'Configure Codex, Claude Code, Gemini, Cursor, OpenCode, Grok, or custom CLIs.',
            },
            {
              label: 'CANVAS',
              title: 'Visual node pipelines',
              detail: 'Wire triggers, Bot execution steps, and human review checkpoints on @xyflow/react.',
            },
            {
              label: 'SANDBOX',
              title: 'Isolated workspace copies',
              detail: 'Run CLI automation on clean repo copies and inspect base commits before touching main.',
            },
            {
              label: 'INVITES',
              title: 'Zero-friction seat claiming',
              detail: 'Assign placeholder members early and let teammates claim seats with one invite link.',
            },
          ],
        },
        {
          id: 'approvals',
          label: 'Reviews & Releases',
          heading: 'Ship with clear ownership and zero blind spots',
          summary:
            'Connect business commitments directly to delivery groups, blocking acceptance items, and pre-release checks across frontend and backend repositories.',
          points: [
            {
              label: 'GOVERNANCE',
              title: 'Human approval gates',
              detail: 'Bots draft code and verification notes; authorized reviewers confirm and advance state.',
            },
            {
              label: 'RELEASE CHECK',
              title: 'Pre-ship risk detection',
              detail: 'Surface branch mismatches, dirty worktrees, and cross-version duplicate bindings.',
            },
            {
              label: 'DELIVERY',
              title: 'Frontend & backend groups',
              detail: 'Bind expected feature branches, target merge branches, and execution logs per repo.',
            },
            {
              label: 'CLARITY',
              title: 'No chat or wiki bloat',
              detail: 'Focused strictly on release planning, requirement delivery, and verifiable execution.',
            },
          ],
        },
        {
          id: 'git',
          label: 'Local Git & Sync',
          heading: 'Local-first speed with optional cloud sync',
          summary:
            'Inspect local Git repositories directly from any requirement or project row, and choose between standalone SQLite desktop, browser preview, or Supabase team sync.',
          points: [
            {
              label: 'GIT OPS',
              title: 'Live branch & diff view',
              detail: 'Inspect branches, stashes, upstream tracking, commit history, and unified diffs.',
            },
            {
              label: 'DESKTOP',
              title: 'Go + MyGo + SQLite',
              detail: 'Native macOS desktop app (plus Windows x64 candidate) with full local CLI access.',
            },
            {
              label: 'CLOUD',
              title: 'Optional Supabase sync',
              detail: 'Sync teams, squads, workflows, versions, and deliveries under Postgres + RLS.',
            },
            {
              label: 'WEB',
              title: 'Static browser preview',
              detail: 'Run immediately in the browser with localStorage fallback before signing in.',
            },
          ],
        },
      ],
    },
    statement: {
      heading: 'Bots accelerate the draft. People own the commit.',
      subtitle:
        'Automated CLI runs happen inside isolated repository copies. Tests, commits, and pushes always wait for your inspection.',
      cta: 'Read Architecture & Docs',
      artworkAlt:
        'Dark midnight ink-slate layered paper topographic relief illuminated by precision cobalt blue rim light',
      cardEyebrow: 'Execution boundary',
      cardTitle: 'Isolated CLI Automation',
      enginesLabel: 'Supported Bot engines',
      engines: ['Codex', 'Claude Code', 'Gemini', 'Cursor', 'OpenCode', 'Grok', 'Custom CLI'],
      guardrail:
        'Every Bot run starts from a clean copy of your bound branch, records the base commit and modified file list, and leaves final testing, commit, and push to human sign-off.',
      metrics: [
        { label: 'RUNTIME', value: 'Desktop · Cloud · Web' },
        { label: 'STORAGE', value: 'SQLite + Supabase RLS' },
      ],
    },
    closing: {
      heading: 'Ready to run cleaner releases.',
      subtitle:
        'Start locally on macOS or try the static web mode, and connect your team when you are ready.',
      primaryCta: 'Explore on GitHub',
      secondaryCta: 'Quick Start Guide',
      artworkAlt:
        'Deep indigo-slate architectural paper relief ridges under twilight light with a fine cobalt blue seam',
    },
    footer: {
      tagline: 'Requirement-driven release, approval & Git workbench for human–agent teams.',
      status: 'Open source on GitHub · macOS Desktop, Windows candidate & Web',
      columns: [
        {
          heading: 'Product',
          links: [
            { label: 'Workflow', href: '#workflow' },
            { label: 'Capabilities', href: '#capabilities' },
            { label: 'Human + Bot', href: '#orchestration' },
            { label: 'Quick Start', href: 'https://github.com/Railmark/Railmark#quick-start', external: true },
          ],
        },
        {
          heading: 'Resources',
          links: [
            { label: 'GitHub Repository', href: 'https://github.com/Railmark/Railmark', external: true },
            { label: '中文说明', href: 'https://github.com/Railmark/Railmark/blob/main/README.zh-CN.md', external: true },
            { label: 'Windows Support', href: 'https://github.com/Railmark/Railmark/blob/main/docs/windows.md', external: true },
            { label: 'Issues', href: 'https://github.com/Railmark/Railmark/issues', external: true },
          ],
        },
        {
          heading: 'Organization',
          links: [
            { label: 'Railmark Org', href: 'https://github.com/Railmark', external: true },
            { label: 'Website Repo', href: 'https://github.com/Railmark/website', external: true },
            { label: '中文版官网', href: '/zh/' },
          ],
        },
      ],
      copyright: '© 2026 Railmark. Built with Go, SQLite, Next.js & Supabase.',
    },
  },
  zh: {
    meta: {
      title: 'Railmark — 业务需求驱动的研发交付、审批与 Git 工作台',
      description:
        '以业务需求驱动、本地优先的研发交付工作台：融合原子化人员配置与多 Bot 自动化编排，覆盖版本规划、评审审批与本地 Git 分支核查。',
    },
    nav: {
      workflow: '交付链路',
      capabilities: '核心能力',
      orchestration: '人机边界',
      switchLabel: 'EN',
      switchHref: '/',
      githubCta: 'GitHub',
    },
    hero: {
      titleLine1: '需求驱动流转，',
      titleLine2: '人工把关交付。',
      subtitle:
        '本地优先的研发交付工作台，将原子化团队、多引擎 Bot 编排、版本评审审批与本地 Git 分支核查收进同一条轨道。',
      primaryCta: '立即开始',
      secondaryCta: '查看 GitHub',
      artworkAlt: '多层冷白纸张等高线浮雕与精密钴蓝轨道线',
      cardEyebrow: '发布核查',
      cardVersion: 'v0.4 · 分支已核对',
      cardItems: [
        { label: 'feat/handoff-audit', status: '分支一致' },
        { label: '本地工作区', status: '无未提交改动' },
        { label: '人工审批闸门', status: '已签署' },
      ],
    },
    workflow: {
      heading: '从业务需求到发版验收的一条连续轨道',
      subtitle:
        '所有讨论结论、Bot 执行产物、审批签署与本地 Git 分支状态都直接挂在需求本身，换人或换 Bot 也能无缝接手。',
      bannerAlt: '90 度俯视多层冷白纸张等高线与精密钴蓝连接轨线',
      capsule: 'Release Check · 4 步交付已校验',
      steps: [
        {
          num: '01',
          title: '需求接入与拆解',
          detail: '通过钉钉 DWS、Ego Lite 登录态网页或粘贴文本解析需求，自动填入版本与子需求草稿。',
        },
        {
          num: '02',
          title: '原子化人员 + Bot 编排',
          detail: '按任务自由组合小团队成员与多引擎 CLI Bot，在 @xyflow/react 画布上编排触发与流转。',
        },
        {
          num: '03',
          title: '评审队列与审批签署',
          detail: '用评审队列、状态看板与双周日历推进排期，保留每一轮交接与人工确认记录。',
        },
        {
          num: '04',
          title: '隔离执行与本地核查',
          detail: 'Bot 在独立源码副本中执行修改，发版前自动拦截分支漂移、脏工作区与跨版本重复绑定。',
        },
      ],
    },
    capabilities: {
      tablistLabel: 'Railmark 核心能力',
      artworkAlt: '冷白档案纸张多层等高线微距切面与精密钴蓝内嵌边缘',
      tabs: [
        {
          id: 'requirements',
          label: '需求池与交接',
          heading: '把每次决策与交接历史留在需求上',
          summary:
            '按版本拆解主需求与子需求，同步保留讨论结论、验收条件与交接快照，避免人员调动或换用 Bot 后上下文断层。',
          points: [
            {
              label: '文档解析',
              title: '多来源 AI 导入',
              detail: '支持钉钉文档（dws）、Ego Lite 登录态网页及粘贴正文生成结构化草稿。',
            },
            {
              label: '交接快照',
              title: '可追溯修订对比',
              detail: '记录产品确认人、研发接收人与每轮退回差异，重新确认后才生效。',
            },
            {
              label: '多维视图',
              title: '队列、看板与日历',
              detail: '在同一套筛选条件下切换评审队列、状态看板与双周排期日历。',
            },
            {
              label: '克制边界',
              title: '不做聊天室与 Wiki',
              detail: '把注意力留给版本目标、待拍板事项和真实可核验的交付证据。',
            },
          ],
        },
        {
          id: 'bots',
          label: '原子化团队与 Bot',
          heading: '按需求灵活组合人员与多引擎 Bot',
          summary:
            '打破固定部门墙：支持多对多小团队、可先占坑后认领的成员席位，以及统一配置和编排的多种本地 CLI 编码引擎。',
          points: [
            {
              label: '多引擎支持',
              title: '覆盖 7 类执行引擎',
              detail: '支持 Codex、Claude Code、Gemini、Cursor、OpenCode、Grok 与自定义 CLI。',
            },
            {
              label: '可视编排',
              title: '节点化工作流画布',
              detail: '基于 @xyflow/react 编排「触发器 → Bot 执行 → 人工验收」流转。',
            },
            {
              label: '副本隔离',
              title: '不污染本地主工作区',
              detail: 'CLI 自动化在独立副本中运行，结果页清晰标出基准提交与改动文件。',
            },
            {
              label: '零摩擦邀请',
              title: '占位席位一键认领',
              detail: '支持先指派占位成员，成员通过专属邀请链接登录后一键认领。',
            },
          ],
        },
        {
          id: 'approvals',
          label: '版本与审批把关',
          heading: '发版前一眼看清风险与待拍板项',
          summary:
            '将业务承诺与前后端仓库交付分组直接关联，通过发布核查与人工审批闸门把风险拦截在合入之前。',
          points: [
            {
              label: '审批闸门',
              title: '人工确认最终生效',
              detail: 'Bot 只负责起草与执行辅助，所有关键决定与验收变更由有权人员确认。',
            },
            {
              label: '发布核查',
              title: '自动排查分支异常',
              detail: '发版前一键暴露分支不符、未提交改动与跨版本重复绑定冲突。',
            },
            {
              label: '仓库分组',
              title: '前后端多仓库协同',
              detail: '为每个关联项目维护预期开发分支、目标合入分支与推进日志。',
            },
            {
              label: '独立复盘',
              title: '交付与业务收益联动',
              detail: '从版本工作台直达具体需求修订，避免用需求数量替代业务结果。',
            },
          ],
        },
        {
          id: 'git',
          label: '本地 Git 与多模式',
          heading: '本地工作台的响应速度，按需开启云端同步',
          summary:
            '从任意项目或交付项直接检查本地仓库状态与 Diff，支持纯本地桌面端、静态浏览器预览及 Supabase 团队协同三种模式。',
          points: [
            {
              label: 'Git 检查',
              title: '分支、Stash 与 Diff',
              detail: '导入目录自动探测 Remote 与基准分支，内置提交历史与文件差异视图。',
            },
            {
              label: '桌面端',
              title: 'Go + MyGo + SQLite',
              detail: '面向 macOS 的原生桌面体验（含 Windows x64 候选构建），完整本地能力。',
            },
            {
              label: '云端控制面',
              title: '可选 Supabase 同步',
              detail: '通过 Auth、Postgres 与 RLS 同步团队、小团队、Bot 配置与发布记录。',
            },
            {
              label: 'Web 预览',
              title: '开箱即用本地兜底',
              detail: '静态导出版本未登录时自动使用 localStorage 运行，登录后无缝切入团队。',
            },
          ],
        },
      ],
    },
    statement: {
      heading: 'Bot 负责提效起草，人来核查拍板。',
      subtitle:
        '所有 CLI 自动化都运行在独立仓库副本中。测试、提交与推送永远等待你亲自核查后执行。',
      cta: '查看架构与文档',
      artworkAlt: '深墨蓝多层纸张等高线暗调浮雕与精密钴蓝边缘光',
      cardEyebrow: '执行边界',
      cardTitle: '独立副本 CLI 自动化',
      enginesLabel: '支持的 Bot 引擎',
      engines: ['Codex', 'Claude Code', 'Gemini', 'Cursor', 'OpenCode', 'Grok', 'Custom CLI'],
      guardrail:
        '每次 Bot 执行都会从已绑定开发分支的干净副本启动，记录基准 Commit 与变更文件清单，并支持直接在系统文件管理器中打开核查。',
      metrics: [
        { label: '运行模式', value: '桌面端 · 云端 · Web' },
        { label: '数据存储', value: 'SQLite + Supabase RLS' },
      ],
    },
    closing: {
      heading: '把版本、审批与分支收进同一条轨道。',
      subtitle: '现在就可以在 macOS 本地运行或预览 Web 模式，需要团队协同时再按需开启云端同步。',
      primaryCta: '前往 GitHub 仓库',
      secondaryCta: '快速开始指南',
      artworkAlt: '暮色深靛蓝纸张层叠轮廓与底端精密钴蓝细光缝',
    },
    footer: {
      tagline: '业务需求驱动的研发交付、审批与 Git 工作台。',
      status: 'GitHub 开源 · 支持 macOS 桌面端、Windows 候选版与 Web 模式',
      columns: [
        {
          heading: '产品',
          links: [
            { label: '交付链路', href: '#workflow' },
            { label: '核心能力', href: '#capabilities' },
            { label: '人机边界', href: '#orchestration' },
            { label: '快速开始', href: 'https://github.com/Railmark/Railmark#quick-start', external: true },
          ],
        },
        {
          heading: '文档与仓库',
          links: [
            { label: 'GitHub 主仓库', href: 'https://github.com/Railmark/Railmark', external: true },
            { label: '中文 README', href: 'https://github.com/Railmark/Railmark/blob/main/README.zh-CN.md', external: true },
            { label: 'Windows 说明', href: 'https://github.com/Railmark/Railmark/blob/main/docs/windows.md', external: true },
            { label: '问题反馈', href: 'https://github.com/Railmark/Railmark/issues', external: true },
          ],
        },
        {
          heading: '组织与语言',
          links: [
            { label: 'Railmark 组织', href: 'https://github.com/Railmark', external: true },
            { label: '官网源码仓库', href: 'https://github.com/Railmark/website', external: true },
            { label: 'English Version', href: '/' },
          ],
        },
      ],
      copyright: '© 2026 Railmark. 基于 Go、SQLite、Next.js 与 Supabase 构建。',
    },
  },
};
