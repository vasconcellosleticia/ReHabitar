import { Link, useLocation } from 'react-router-dom';
import { 
  Home, Map, AlertTriangle, LayoutDashboard, 
  Bell, User, Settings, LogOut, Shield, FileText, 
  ChevronRight, Building2
} from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { Badge } from '@/components/ui/badge';

const navItems = [
  { path: '/', label: 'Início', icon: Home, roles: ['cidadao', 'fiscal', 'admin'] },
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['cidadao', 'fiscal', 'admin'] },
  { path: '/mapa', label: 'Mapa', icon: Map, roles: ['cidadao', 'fiscal', 'admin'] },
  { path: '/denuncias', label: 'Denúncias', icon: AlertTriangle, roles: ['cidadao', 'fiscal', 'admin'] },
  { path: '/relatorios', label: 'Relatórios', icon: FileText, roles: ['fiscal', 'admin'] },
  { path: '/admin', label: 'Painel Admin', icon: Shield, roles: ['admin'] },
];

export default function Sidebar({ user, collapsed = false, onClose }) {
  const location = useLocation();
  const userRole = user?.role || 'cidadao';

  const filteredNav = navItems.filter(item => item.roles.includes(userRole));

  const handleLogout = () => {
    base44.auth.logout('/');
  };

  return (
    <div className="flex flex-col h-full bg-rehabitar-azul text-white shadow-sidebar">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
        <div className="w-9 h-9 rounded-xl bg-rehabitar-turquesa/20 flex items-center justify-center flex-shrink-0">
          <Building2 className="w-5 h-5 text-rehabitar-turquesa" />
        </div>
        {!collapsed && (
          <div>
            <span className="font-montserrat font-800 text-lg text-white">ReHabitar</span>
            <p className="text-xs text-white/50 -mt-0.5">Gestão Urbana</p>
          </div>
        )}
      </div>

      {/* User info */}
      {!collapsed && user && (
        <div className="px-4 py-4 border-b border-white/10">
          <div className="flex items-center gap-3 bg-white/5 rounded-xl p-3">
            <div className="w-9 h-9 rounded-full bg-rehabitar-turquesa flex items-center justify-center text-sm font-bold flex-shrink-0">
              {user.full_name?.charAt(0) || 'U'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-white truncate">{user.full_name || 'Usuário'}</p>
              <p className="text-xs text-white/50 truncate capitalize">{userRole}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {filteredNav.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || 
            (item.path !== '/' && location.pathname.startsWith(item.path));
          
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group
                ${isActive 
                  ? 'bg-white/15 text-white sidebar-active' 
                  : 'text-white/60 hover:bg-white/8 hover:text-white'
                }`}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 transition-colors ${isActive ? 'text-rehabitar-turquesa' : 'group-hover:text-rehabitar-turquesa'}`} />
              {!collapsed && (
                <span className="text-sm font-medium">{item.label}</span>
              )}
              {isActive && !collapsed && (
                <ChevronRight className="w-3 h-3 ml-auto text-rehabitar-verde opacity-70" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className="px-3 py-4 border-t border-white/10 space-y-1">
        <Link 
          to="/perfil" 
          onClick={onClose}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/60 hover:bg-white/8 hover:text-white transition-all duration-200"
        >
          <User className="w-5 h-5" />
          {!collapsed && <span className="text-sm font-medium">Perfil</span>}
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/60 hover:bg-red-500/20 hover:text-red-300 transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          {!collapsed && <span className="text-sm font-medium">Sair</span>}
        </button>
      </div>
 