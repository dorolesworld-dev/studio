import { SidebarTrigger } from '@/components/ui/sidebar';
import { ThemeToggle } from '@/components/theme-toggle';

const Header = () => {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-8">
      <SidebarTrigger className="md:hidden" />
      <h1 className="font-headline text-xl font-semibold tracking-tight">
        Real-time generation
      </h1>
      <div className="ml-auto">
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;
