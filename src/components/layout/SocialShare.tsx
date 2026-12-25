"use client";

import styles from "./Footer.module.css";

const networks = [
  {
    name: "Facebook",
    share: "https://www.facebook.com/sharer/sharer.php?u=",
    icon: <path d="M14 22V13h3l.5-3H14V8c0-1.5.5-2 2-2h2V2.5A22 22 0 0 0 15 2c-3.5 0-5 2-5 5.5V10H7v3h3v9z" />,
  },
  {
    name: "X",
    share: "https://twitter.com/intent/tweet?url=",
    icon: <path fillRule="evenodd" d="M2 3h6.4l4.9 6.6L19 3h2l-6.8 7.9L22 21h-6.4l-5.3-7L4 21H2l7.3-8.2L2 3Zm3 1.5 11.4 15h2.5L7.6 4.5z" />,
  },
  {
    name: "LinkedIn",
    share: "https://www.linkedin.com/sharing/share-offsite/?url=",
    icon: <path d="M3 9h4v12H3zm2-7a2.3 2.3 0 1 1 0 4.6A2.3 2.3 0 1 1 5 2Zm5 7h3.8v1.7A4 4 0 0 1 17.5 8.6C21 8.6 22 11 22 14v7h-4v-6.4c0-1.6-.4-2.6-1.9-2.6-1.6 0-2.1 1.2-2.1 2.6V21h-4z" />,
  },
];

export function SocialShare() {
  return (
    <div className={styles.social} role="group" aria-label="Share this website">
      {networks.map(({ name, share, icon }) => (
        <button
          key={name}
          type="button"
          aria-label={`Share on ${name} (opens in a new tab)`}
          title={`Share on ${name}`}
          onClick={() => {
            const url = encodeURIComponent(window.location.origin + window.location.pathname);
            window.open(share + url, "_blank", "noopener,noreferrer");
          }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{icon}</svg>
        </button>
      ))}
    </div>
  );
}
