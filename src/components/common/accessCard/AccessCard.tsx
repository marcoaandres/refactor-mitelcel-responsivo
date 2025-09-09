import Link from "next/link";
import React from "react";

interface AccessCardProps {
  href: string;
  title: string;
}

export const AccessCard = ({ href, title }: AccessCardProps) => (
  <Link href={href} className="AccessCard">
      <div className="AccessCard__content">
        <p className="AccessCard__title">{title}</p>
      </div>
  </Link>
);
