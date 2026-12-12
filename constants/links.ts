export const GITHUB = {
  branch: "main",
  org: "shadcn-labs",
  repo: "framecn",
  user: "shadcn-labs",
} as const;

const githubUrl = `https://github.com/${GITHUB.org}/${GITHUB.repo}`;

export const LINK = {
  DISCORD: "https://discord.gg/N6G36KhYK4",
  EDITFRAME: "https://editframe.com",
  EMAIL: "hello@shadcn-labs.com",
  GITHUB: githubUrl,
  ISSUES: `${githubUrl}/issues`,
  LICENSE: `${githubUrl}/blob/${GITHUB.branch}/LICENSE`,
  PORTFOLIO: "https://aniketpawar.com",
  SHADCN_LABS: "https://shadcn-labs.com",
  SHADCN_LABS_GITHUB: "https://github.com/shadcn-labs",
  SHADCN_MCP_DOCS: "https://ui.shadcn.com/docs/mcp",
  SHADCN_WEEKLY: "https://shadcnweekly.com",
  SHADCN_WEEKLY_LATEST_ISSUE: "https://www.shadcnweekly.com/issue/latest",
  SPONSOR: `https://github.com/sponsors/${GITHUB.org}`,
  X: "https://x.com/alaymanguy",
  X_SHADCN_LABS: "https://x.com/shadcnlabs",
} as const;
