'use client';

import { Home, Sparkles, Compass, Bookmark } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const links = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Mood Quiz', href: '/moodQuiz',  },
  { name: 'Discover', href: '/discover',  },
  { name: 'Watchlist', href: '/wishlist', },
];

type NavLinksProps = {
  onLinkClick?: () => void;
};

export default function NavLinks({ onLinkClick }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <>
      {links.map((link) => {
        // const LinkIcon = link.icon;
        return (
          <Link
            key={link.name}
            href={link.href}
            onClick={onLinkClick}
            className={clsx(
              'flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-white/80 hover:bg-white/10 hover:text-white transition-colors',
              {
                'bg-white/10 text-cyan-400': pathname === link.href,
              }
            )}
          >
            {/* <LinkIcon className="w-5 h-5" /> */}
            <span>{link.name}</span>
          </Link>
        );
      })}
    </>
  );
}