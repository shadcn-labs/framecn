import {
  BlueskyIcon,
  DiscordIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  RedditIcon,
  ThreadsIcon,
  XIcon,
} from "@/components/icons";

const SOCIALS = [
  { Icon: XIcon, name: "X / Twitter", url: "https://twitter.com/shadcnlabs" },
  {
    Icon: LinkedInIcon,
    name: "LinkedIn",
    url: "https://www.linkedin.com/company/shadcn-labs",
  },
  { Icon: GitHubIcon, name: "GitHub", url: "https://github.com/shadcn-labs" },
  {
    Icon: DiscordIcon,
    name: "Discord",
    url: "https://discord.com/invite/N6G36KhYK4",
  },
  {
    Icon: BlueskyIcon,
    name: "Bluesky",
    url: "https://bsky.app/profile/shadcnlabs.bsky.social",
  },
  { Icon: RedditIcon, name: "Reddit", url: "https://reddit.com/r/shadcnlabs" },
  {
    Icon: InstagramIcon,
    name: "Instagram",
    url: "https://www.instagram.com/shadcnlabs",
  },
  {
    Icon: ThreadsIcon,
    name: "Threads",
    url: "https://www.threads.com/@shadcnlabs",
  },
];

export const SocialList = () => (
  <ul className="socials">
    {SOCIALS.map(({ Icon, name, url }) => (
      <li key={name}>
        <a href={url} target="_blank" rel="noreferrer" aria-label={name} title={name}>
          <Icon />
        </a>
      </li>
    ))}
  </ul>
);
