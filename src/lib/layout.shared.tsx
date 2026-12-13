import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <div className="flex items-center gap-2">
          <svg
            className="size-6 site-logo"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="navLogoGradient" gradientUnits="userSpaceOnUse" x1="22" y1="2" x2="2" y2="22">
                <stop offset="0" stopColor="#C9B6FF" />
                <stop offset="1" stopColor="#8456E8" />
              </linearGradient>
            </defs>
            <path d="m18 2 4 4" />
            <path d="m17 7 3-3" />
            <path className="site-logo-fill" d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5Z" />
            <path d="m5 19-3 3" />
            <path d="m14 4 6 6" />
          </svg>
          <span className="font-semibold">{appName}</span>
        </div>
      ),
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
