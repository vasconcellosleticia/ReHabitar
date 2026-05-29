import { useState } from 'react';
import { CheckCircle2, Clock, Search, MapPin, User, Calendar, Loader2, ChevronRight, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { base44 } from '@/api/base44Client';
import StatusBadge from '@/components/shared/StatusBadge';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale/pt-BR';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';

const PRIORIDADE_COLOR = {
  Urgente: 'bg-red-100 text-red-700 border border-red-200',
  Alta: 'bg-orange-100 text-orange-700 border border-orange-200',
  Média: 'bg-yellow-100 text-yellow-700 border border-yellow-200',
  Baixa: 'bg-green-100 text-green-700 border border-green-200',
};

const TIPO_ICON = {
  'Imóvel abandonado': '🏚️',
  'Risco estrutural': '⚠️',
  'Acúmulo de lixo/entulho': '🗑️',
  'Risco de desabamento': '🏗️',
  'Invasão': '🔓',
  'Outros': '📋',
};

export default function PainelPendentes({ denuncias, onStatusChange, loading }) {
  const [search, setSearch] = useState('');
  const [filtroStatus, setFiltroStatus] = useState('Pendentes');
  const [updating, setUpdating] = useState(null);

  const handleUpdate = async (id, newStatus) => {
    setUpdating(id);
    await onStatusChange(id, newStatus);
    setUpdating(null);
  };

  const STATUS_FILTERS = ['Pendentes', 'Em análise', 'Em andamento', 'Aguardando vistoria', 'Todos'];

  const filtered = denuncias.filter(d => {
    const isPendente = filtroStatus === 'Pendentes'
      ? ['Em análise', 'Aguardando vistoria'].includes(d.status)
      : filtroStatus === 'Todos' || d.status === filtroStatus;

    const matchSearch = !search ||
      d.tipo?.toLowerCase().includes(search.toLowerCase()) ||
      d.endereco?.toLowerCase().includes(search.toLowerCase()) ||
      d.protocolo?.toLowerCase().includes(search.toLowerCase()) ||
      d.cidadao_nome?.toLowerCase().includes(search.toLowerCase());

    return isPendente && matchSearch;
  });

  const pendentesCount = denuncias.filter(d => ['Em análise', 'Aguardando vistoria'].includes(d.status)).length;

  return (
    <div className="space-y-4">
      {/* Alerta de pendentes */}
      {pendentesCount > 0 && (
        <div className="bg-rehabitar-amarelo/10 border border-rehabitar-amarelo/30 rounded-2xl px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-rehabitar-amarelo/20 flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 text-rehabitar-amarelo" />
            </div>
            <div>
              <p className="font-semibold text-slate-800 text-sm">
                {pendentesCount} {pendentesCount === 1 ? 'denúncia pendente' : 'denúncias pendentes'} aguardando ação
              </p>
              <p className="text-xs text-slate-500 mt-0.5">Revise e atualize o status das denúncias abaixo</p>
            </div>
          </div>
          <span className="text-2xl font-montserrat font-black text-rehabitar-amarelo">{pendentesCount}</span>
        </div>
      )}

      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Buscar por tipo, endereço, protocolo..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9 border-slate-200"
          />
        </div>
        <div className="flex gap-1 bg-slate-100 rounded-xl p-1 overflow-x-auto">
          {STATUS_FILTERS.map(f => (
            <button key={f} onClick={() => setFiltroStatus(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                filtroStatus === f ? 'bg-white text-rehabitar-azul shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}>
              {f}
              {f === 'Pendentes' && pendentesCount > 0 && (
                <span className="ml-1.5 bg-rehabitar-amarelo text-rehabitar-azul text-xs rounded-full px-1.5 py-0.5 font-bold">
                  {pendentesCount}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Lista de denúncias */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-28 bg-slate-100 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
          <div className="text-4xl mb-3">✅</div>
          <p className="font-semibold text-slate-600">Nenhuma denúncia pendente</p>
          <p className="text-sm text-slate-400 mt-1">Todas as denúncias estão atualizadas</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(d => (
            <div key={d.id} className="bg-white rounded-2xl border border-slate-200 p-4 hover:border-rehabitar-turquesa/30 hover:shadow-md transition-all">
              <div className="flex items-start gap-4">
                {/* Ícone */}
                <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-xl flex-shrink-0">
                  {TIPO_ICON[d.tipo] || '📋'}
                </div>

                {/* Conteúdo */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div>
                      <h4 className="font-semibold text-slate-800 text-sm">{d.tipo}</h4>
                      <div className="flex items-center gap-1 mt-0.5 text-slate-500">
                        <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                        <span className="text-xs truncate max-w-xs">{d.endereco}{d.bairro ? `, ${d.bairro}` : ''}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {d.prioridade && (
                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${PRIORIDADE_COLOR[d.prioridade] || PRIORIDADE_COLOR['Média']}`}>
                          {d.prioridade}
                        </span>
                      )}
                      <StatusBadge status={d.status} />
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                    {d.cidadao_nome && (
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {d.cidadao_nome}
                      </span>
                    )}
                    {d.created_date && (
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {format(new Date(d.created_date), "dd MMM yyyy", { locale: ptBR })}
                      </span>
                    )}
                    {d.protocolo && (
                      <span className="font-mono font-semibold text-slate-500">#{d.protocolo}</span>
                    )}
                  </div>

                  {/* Ações rápidas */}
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100 flex-wrap">
                    <span className="text-xs text-slate-400 mr-1">Alterar status:</span>
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={updating === d.id || d.status === 'Em análise'}
                      onClick={() => handleUpdate(d.id, 'Em análise')}
                      className="h-7 px-3 text-xs border-rehabitar-amarelo/50 text-rehabitar-amarelo hover:bg-rehabitar-amarelo/10 disabled:opacity-40"
                    >
                      {updating === d.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <Clock className="w-3 h-3" />}
                      Em análise
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={updating === d.id || d.status === 'Em andamento'}
                      onClick={() => handleUpdate(d.id, 'Em andamento')}
                      className="h-7 px-3 text-xs border-rehabitar-turquesa/50 text-rehabitar-turquesa hover:bg-rehabitar-turquesa/10 disabled:opacity-40"
                    >
                      {updating === d.id ? <Loader2 className="w-3 h-3 animate-spin" /> : null}
                      Em andamento
                    </Button>
                    <Button
                      size="sm"
                      disabled={updating === d.id || d.status === 'Resolvido'}
                      onClick={() => handleUpdate(d.id, 'Resolvido')}
                      className="h-7 px-3 text-xs bg-rehabitar-verde hover:bg-rehabitar-verde/90 text-white disabled:opacity-40"
                    >
                      {updating === d.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <CheckCircle2 className="w-3 h-3" />}
                      Resolvido
                    </Button>
                    <Link to={`/denuncia/${d.id}`} className="ml-auto">
                      <Button size="sm" variant="ghost" className="h-7 px-2 text-xs text-slate-400 hover:text-rehabitar-turquesa">
                        Ver detalhes <ChevronRight className="w-3 h-3" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}