import { Heart, Home, Library, Search } from 'lucide-react';

const MOBILE_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'library', label: 'Library', icon: Library },
  { id: 'favourites', label: 'Liked', icon: Heart },
];

export function MobileNav({ activeView, onNavigate }) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="flex items-center justify-around border-t border-sonora-border bg-sonora-panel/95 px-2 py-2 backdrop-blur-lg md:hidden"
    >
      {MOBILE_ITEMS.map(({ id, label, icon: Icon }) => {
        const isActive = activeView === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onNavigate(id)}
            className={`flex flex-col items-center gap-1 rounded-lg px-3 py-1 text-[11px] font-medium transition-colors ${
              isActive ? 'text-sonora-accentSoft' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Icon className="h-5 w-5" />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
