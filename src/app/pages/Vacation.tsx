import { useState } from "react";
import { 
  CalendarDays, 
  Plus, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Palmtree, 
  Info,
  CalendarX,
  GraduationCap,
  Baby,
  X,
  FileText
} from "lucide-react";
import { clsx } from "clsx";

// --- ТИПЫ ОТПУСКОВ (из схемы) ---
const LEAVE_TYPES = [
  { id: "annual_main", label: "Ежегодный основной оплачиваемый", icon: Palmtree, color: "text-emerald-500" },
  { id: "annual_extra", label: "Ежегодный дополнительный", icon: Plus, color: "text-emerald-500" },
  { id: "unpaid", label: "Без сохранения ЗП (Отгул)", icon: CalendarX, color: "text-zinc-500" },
  { id: "study", label: "Учебный отпуск", icon: GraduationCap, color: "text-blue-500" },
  { id: "maternity", label: "По беременности и родам / уходу", icon: Baby, color: "text-rose-500" },
];

// --- MOCK ДАННЫЕ ЗАЯВЛЕНИЙ ---
const MY_REQUESTS = [
  { id: "REQ-001", type: "annual_main", typeLabel: "Ежегодный оплачиваемый", startDate: "2026-06-10", endDate: "2026-06-24", days: 14, status: "Approved", dateApplied: "15 мая 2026" },
  { id: "REQ-002", type: "unpaid", typeLabel: "Без сохранения ЗП (Отгул)", startDate: "2026-05-05", endDate: "2026-05-06", days: 2, status: "Done", dateApplied: "20 апр 2026" },
  { id: "REQ-003", type: "annual_main", typeLabel: "Ежегодный оплачиваемый", startDate: "2025-12-25", endDate: "2026-01-10", days: 14, status: "Done", dateApplied: "01 дек 2025" },
];

const BALANCE = {
  total: 28,
  used: 14, // Использовано или запланировано
  get available() { return this.total - this.used; }
};

const TABS = [
  { id: "my_leaves", label: "Мои заявления" },
  { id: "rules", label: "Памятка по отпускам" },
];

export function Vacation() {
  const [activeTab, setActiveTab] = useState("my_leaves");
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Состояние формы
  const [formData, setFormData] = useState({
    typeId: "annual_main",
    startDate: "",
    endDate: "",
    comment: ""
  });

  // Простой расчет разницы в днях
  const calculateDays = (start: string, end: string) => {
    if (!start || !end) return 0;
    const d1 = new Date(start);
    const d2 = new Date(end);
    const diffTime = Math.abs(d2.getTime() - d1.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 чтобы включить оба дня
    return diffDays > 0 ? diffDays : 0;
  };

  const requestedDays = calculateDays(formData.startDate, formData.endDate);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Заявка на отпуск:", { ...formData, days: requestedDays });
    setIsModalOpen(false);
    setFormData({ typeId: "annual_main", startDate: "", endDate: "", comment: "" });
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'Approved': return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20"><CheckCircle2 className="w-3.5 h-3.5" /> Одобрено</span>;
      case 'Pending': return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20"><Clock className="w-3.5 h-3.5" /> На согласовании</span>;
      case 'Done': return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-100 text-zinc-700 border border-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:border-zinc-700"><CheckCircle2 className="w-3.5 h-3.5" /> Использован</span>;
      default: return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20"><AlertCircle className="w-3.5 h-3.5" /> Отклонено</span>;
    }
  };

  return (
    <div className="flex-1 flex flex-col space-y-6 pb-10 w-full mx-auto relative">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Отпуск</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">Оформление заявлений, баланс дней и отгулы</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 dark:bg-blue-500 rounded-xl text-sm font-medium text-white hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors shadow-sm cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" /> Оформить заявление
        </button>
      </div>

      {/* MAIN CARD */}
      <div className="flex-1 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
        
        {/* СТРОГИЕ ТАБЫ */}
        <div className="border-b border-zinc-200 dark:border-zinc-800 px-6 sm:px-10 overflow-x-auto scrollbar-hide shrink-0 bg-zinc-50/30 dark:bg-zinc-900/30">
          <div className="flex gap-6 min-w-max">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={clsx(
                  "py-4 text-sm font-medium transition-colors relative cursor-pointer",
                  activeTab === tab.id 
                    ? "text-blue-600 dark:text-blue-400" 
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50"
                )}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400 rounded-t-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-6 sm:p-10 overflow-y-auto flex-1 bg-zinc-50/30 dark:bg-zinc-900/30">
          
          {activeTab === "my_leaves" && (
            <div className="max-w-5xl space-y-8">
              
              {/* БАЛАНС ДНЕЙ */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                      <CalendarDays className="w-5 h-5" />
                    </div>
                    <p className="text-sm font-semibold text-zinc-500 uppercase tracking-widest">Доступно</p>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-zinc-900 dark:text-zinc-50">{BALANCE.available}</span>
                    <span className="text-sm font-medium text-zinc-500">дней</span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-2">Оплачиваемого отпуска на текущий год</p>
                </div>
                
                <div className="md:col-span-2 bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col justify-center">
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50 mb-4">Статистика текущего года</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-end mb-1.5">
                        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Использовано / Запланировано</span>
                        <span className="text-sm font-bold text-zinc-900 dark:text-zinc-50">{BALANCE.used} из {BALANCE.total}</span>
                      </div>
                      <div className="h-3 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full bg-emerald-500 transition-all" 
                          style={{ width: `${(BALANCE.used / BALANCE.total) * 100}%` }} 
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ИСТОРИЯ ЗАЯВЛЕНИЙ */}
              <div>
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-4">История заявлений</h2>
                <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm overflow-hidden">
                  <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-800/30 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                    <div className="col-span-4">Тип отпуска</div>
                    <div className="col-span-3">Период</div>
                    <div className="col-span-2 text-center">Дней</div>
                    <div className="col-span-3 text-right">Статус</div>
                  </div>
                  
                  <div className="divide-y divide-zinc-100 dark:divide-zinc-800/50">
                    {MY_REQUESTS.map((req) => {
                      const Icon = LEAVE_TYPES.find(t => t.id === req.type)?.icon || CalendarDays;
                      const iconColor = LEAVE_TYPES.find(t => t.id === req.type)?.color || "text-zinc-500";
                      
                      return (
                        <div key={req.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-5 items-center hover:bg-zinc-50 dark:hover:bg-zinc-800/20 transition-colors">
                          <div className="col-span-1 md:col-span-4 flex items-center gap-3">
                            <div className={clsx("w-10 h-10 rounded-xl bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center shrink-0 border border-zinc-100 dark:border-zinc-700", iconColor)}>
                              <Icon className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="font-semibold text-sm text-zinc-900 dark:text-zinc-50">{req.typeLabel}</p>
                              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Создано: {req.dateApplied}</p>
                            </div>
                          </div>
                          
                          <div className="col-span-1 md:col-span-3">
                            <span className="md:hidden text-xs text-zinc-500 block mb-1">Период</span>
                            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                              {new Date(req.startDate).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })} — {new Date(req.endDate).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </p>
                          </div>
                          
                          <div className="col-span-1 md:col-span-2 md:text-center">
                            <span className="md:hidden text-xs text-zinc-500 block mb-1">Дней</span>
                            <span className="text-sm font-bold text-zinc-900 dark:text-zinc-50">{req.days}</span>
                          </div>

                          <div className="col-span-1 md:col-span-3 flex md:justify-end">
                            {getStatusBadge(req.status)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "rules" && (
            <div className="max-w-3xl space-y-6">
              <div className="bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 rounded-2xl p-6 flex items-start gap-4">
                <Info className="w-6 h-6 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <div className="space-y-2 text-sm text-blue-900 dark:text-blue-100">
                  <h3 className="font-semibold text-base">Правила оформления отпусков</h3>
                  <p>Заявление на ежегодный оплачиваемый отпуск необходимо подавать <strong>минимум за 14 дней</strong> до его начала (согласно ст. 136 ТК РФ).</p>
                  <p>Отпуск можно делить на части, но хотя бы одна из частей должна быть <strong>не менее 14 календарных дней</strong>.</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {LEAVE_TYPES.map(type => (
                  <div key={type.id} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 rounded-2xl shadow-sm flex items-center gap-4">
                    <div className={clsx("w-12 h-12 rounded-xl bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center shrink-0 border border-zinc-100 dark:border-zinc-700", type.color)}>
                      <type.icon className="w-6 h-6" />
                    </div>
                    <span className="font-medium text-sm text-zinc-900 dark:text-zinc-50">{type.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* МОДАЛКА: ОФОРМИТЬ ЗАЯВЛЕНИЕ */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-5 border-b border-zinc-100 dark:border-zinc-800/50 flex items-center justify-between shrink-0">
              <div>
                <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Новое заявление</h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">Оформление отсутствия</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 rounded-xl text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1 scrollbar-hide">
              <form id="leave-form" onSubmit={handleSubmit} className="space-y-5">
                
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Вид отпуска</label>
                  <select 
                    value={formData.typeId} 
                    onChange={e => setFormData({...formData, typeId: e.target.value})}
                    className="w-full px-3 py-2.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-zinc-900 dark:text-zinc-50 cursor-pointer"
                  >
                    {LEAVE_TYPES.map(type => (
                      <option key={type.id} value={type.id}>{type.label}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">С какого числа</label>
                    <input 
                      type="date" required
                      value={formData.startDate} 
                      onChange={e => setFormData({...formData, startDate: e.target.value})}
                      className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-zinc-900 dark:text-zinc-50 cursor-text"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">По какое число</label>
                    <input 
                      type="date" required min={formData.startDate}
                      value={formData.endDate} 
                      onChange={e => setFormData({...formData, endDate: e.target.value})}
                      className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-zinc-900 dark:text-zinc-50 cursor-text"
                    />
                  </div>
                </div>

                {requestedDays > 0 && (
                  <div className="bg-blue-50 dark:bg-blue-500/10 p-4 rounded-xl flex items-center justify-between border border-blue-100 dark:border-blue-500/20">
                    <span className="text-sm font-medium text-blue-800 dark:text-blue-300">Количество календарных дней:</span>
                    <span className="text-lg font-bold text-blue-600 dark:text-blue-400">{requestedDays}</span>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Комментарий <span className="text-zinc-400 font-normal">(опционально)</span></label>
                  <textarea 
                    value={formData.comment} 
                    onChange={e => setFormData({...formData, comment: e.target.value})}
                    rows={3}
                    className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-zinc-900 dark:text-zinc-50 resize-none"
                    placeholder="Например: По семейным обстоятельствам..."
                  />
                </div>

                {formData.typeId === 'annual_main' && requestedDays > BALANCE.available && (
                  <div className="flex items-start gap-2 text-rose-600 dark:text-rose-400 text-xs mt-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>Внимание: запрашиваемое количество дней ({requestedDays}) превышает ваш доступный баланс ({BALANCE.available}). Заявление может быть отклонено HR.</span>
                  </div>
                )}

              </form>
            </div>
            
            <div className="p-6 border-t border-zinc-100 dark:border-zinc-800/50 flex items-center justify-end gap-3 shrink-0 bg-zinc-50/50 dark:bg-zinc-900/50">
              <button 
                type="button" onClick={() => setIsModalOpen(false)} 
                className="px-4 py-2 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
              >
                Отмена
              </button>
              <button 
                form="leave-form" type="submit" 
                className="px-4 py-2 bg-blue-600 dark:bg-blue-500 rounded-xl text-sm font-medium text-white hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors shadow-sm cursor-pointer"
              >
                Отправить на подпись
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}