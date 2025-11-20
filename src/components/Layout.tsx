import { NavLink } from 'react-router-dom';
import { Avatar } from 'primereact/avatar';
import { Badge } from 'primereact/badge';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const navItems = [
    { path: '/', label: 'Dashboard', icon: 'pi pi-home' },
    { path: '/users', label: 'Users', icon: 'pi pi-users' },
    { path: '/gallery', label: 'Gallery', icon: 'pi pi-images' },
    { path: '/forms', label: 'Forms', icon: 'pi pi-file-edit' }
  ];

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950">
      <header className="bg-white dark:bg-surface-900 border-b border-surface-200 dark:border-surface-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-bold text-surface-900 dark:text-white">
                Management System
              </h1>
            </div>

            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                      isActive
                        ? 'bg-[var(--p-button-secondary-background)]'
                        : 'text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800'
                    }`
                  }
                >
                  <i className={item.icon} />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <Badge.Overlay>
                <i className="pi pi-bell text-2xl text-surface-600 dark:text-surface-400 cursor-pointer hover:text-surface-900 dark:hover:text-white transition-colors" />
                <Badge shape="circle" severity="danger">3</Badge>
              </Badge.Overlay>

              <Avatar size="normal" shape="circle">
                <Avatar.Image src="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" />
                <Avatar.Fallback>AM</Avatar.Fallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
