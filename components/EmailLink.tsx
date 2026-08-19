"use client";

import { site } from "@/content/site";

export default function EmailLink({ className = "" }: { className?: string }) {
  const href = `mailto:${site.emailUser}@${site.emailDomain}`;
  return (
    <a href={href} className={`email-plain ${className}`}>
      {site.emailUser}
      <span aria-hidden="true">&#64;</span>
      {site.emailDomain}
    </a>
  );
}
