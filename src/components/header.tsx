import { Logout } from './logout';
import { ModeSwitcher } from './mode-switcher';

export async function Header() {
  return (
    <header className="relative flex justify-between items-center p-4 w-full border-b bg-background">
      <div className="flex items-center justify-between gap-4 w-2/3 mx-auto">
        <Logout />
        <ModeSwitcher />
      </div>
    </header>
  );
}
