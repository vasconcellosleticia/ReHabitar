import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import { Bell, Menu, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import { Outlet } from 'react-router-dom';

export default function AppLayout() {
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifCount, setNotifCount] = useState(0);
  const location = useLocation();

  useEffect(() => {
    base44.auth.me().then(u => setUser(u)).catch(() => {});
  }, []);

  useEffect(() => {
    if (user?.email) {
      base44.entities.Notificacao.filter({ user_email: user.email, lida: false })
        .then(n => setNotifCount(n.length)).catch(() => {});
    }
  }, [user]);

  const pageTitle = {
    '/dashboard': 'Dashboard',
    '/mapa': 'Mapa Interativo',
    '/denuncias': 'Denúncias',
    '/nova-denuncia': 'Nova Denúncia',
    '/admin': 'Painel Administrativo',
    '/perfil': 'Meu Perfil',
    '/relatorios': 'Relatórios',
  }[location.pathname] || 'ReHabitar';

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex w-64 flex-shrink-0">
        <Sidebar user={user} />
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <div className="relative w-72 flex-shrink-0">
            <Sidebar user={user} onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 px-4 lg:px-6 py-3.5 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <button 
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-5 h-5 text-slate-600" />
            </button>
            <div>
              <h1 className="font-montserrat font-bold text-slate-800 text-lg leading-tight">{pageTitle}</h1>
              <p className="text-xs text-slate-400 hidden sm:block">Sistema de Gestão Urbana · Recife, PE</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/nova-denuncia">
              <Button size="sm" className="bg-rehabitar-turquesa hover:bg-rehabitar-turquesa/90 text-white hidden sm:flex gap-1.5">
                <Plus className="w-4 h-4" />
                Nova Denúncia
              </Button>
            </Link>
            <Link to="/nova-denuncia" className="sm:hidden">
              <Button size="icon" className="bg-rehabitar-turquesa hover:bg-rehabitar-turquesa/90 text-white w-9 h-9">
                <Plus className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/perfil">
              <button className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors">
                <Bell className="w-5 h-5 text-slate-600" />
                {notifCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rehabitar-laranja rounded-full text-xs text-white flex items-center justify-center font-bold">
                    {notifCount > 9 ? '9+' : notifCount}
                  </span>
                )}
              </button>
            </Link>
            {user && (
              <Link to="/perfil">
                <div className="w-8 h-8 rounded-full bg-rehabitar-azul flex items-center justify-center text-white text-sm font-bold cursor-pointer hover:opacity-80 transition-opacity">
                  {user.full_name?.charAt(0) || 'U'}
                </div>
              </Link>
            )}
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}