import { Link } from 'react-router-dom';
import { MapPin, Calendar, ChevronRight } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale/pt-BR';

export default function DenunciaCard({ denuncia, compact = false }) {
  const tipoIcons = {
    'Imóvel abandonado': '🏚️',
    'Risco estrutural': '⚠️',
    'Acúmulo de lixo/entulho': '🗑️',
    'Risco de desabamento': '🏗️',
    'Invasão': '🔓',
    'Outros': '📋',
  };

  return (
    <Link to={`/denuncia/${denuncia.id}`} className="block">
      <div className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-card-hover hover:border-rehabitar-turquesa/30 transition-all duration-200 card-hover group">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0 flex-1">
            <div className="w-10 h-10 rounded-xl bg-rehabitar-areia flex items-center justify-center text-lg flex-shrink-0">
              {tipoIcons[denuncia.tipo] || '📋'}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-slate-800 text-sm leading-tight">{denuncia.tipo}</h3>
              <div className="flex items-center gap-1 mt-1 text-slate-500">
                <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="text-xs truncate">{denuncia.endereco}</span>
              </div>
              {!compact && denuncia.descricao && (
                <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">{denuncia.descricao}</p>
              )}
              <div className="flex items-center gap-3 mt-2">
                <StatusBadge status={denuncia.status} />
                {denuncia.data_ocorrencia && (
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {format(new Date(denuncia.data_ocorrencia), "dd MMM yyyy", { locale: ptBR })}
                  </span>
                )}
              </div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-rehabitar-turquesa transition-colors flex-shrink-0 mt-1" />
        </div>
        {denuncia.protocolo && (
          <div className="mt-3 pt-3 border-t border-slate-100">
            <span className="text-xs text-slate-400">Protocolo: <span className="font-mono font-semibold text-slate-600">{denuncia.protocolo}</span></span>
          </div>
        )}
      </div>
    </Link>
  );
}