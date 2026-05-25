import { useState, useMemo } from "react";
import { useNavigate } from "react-router";
import { 
  Search, 
  Mail,
  Phone,
  ChevronRight,
  Palmtree,
  Calendar as CalendarIcon,
  Users,
  Clock,
  BriefcaseMedical,
  Info
} from "lucide-react";
import { clsx } from "clsx";

// --- MOCK ДАННЫЕ УЧАСТНИКОВ ---
const TEAM_MEMBERS = [
  { id: "1", name: "Алексей Смирнов", role: "Team Lead", email: "a.smirnov@project-support.ru", phone: "+7 (999) 123-45-67", avatar: "https://images.unsplash.com/photo-1554765345-6ad6a5417cde?w=100&h=100&fit=crop" },
  { id: "2", name: "Анна Лебедева", role: "Product Manager", email: "a.lebedeva@project-support.ru", phone: "+7 (999) 234-56-78", avatar: "https://images.unsplash.com/photo-1649589244330-09ca58e4fa64?w=100&h=100&fit=crop" },
  { id: "3", name: "Иван Макаров", role: "Backend Разработчик", email: "i.makarov@project-support.ru", phone: "+7 (999) 345-67-89", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop" },
  { id: "4", name: "Елена Сидорова", role: "QA Engineer", email: "e.sidorova@project-support.ru", phone: "+7 (999) 456-78-90", avatar: "https://images.unsplash.com/photo-1622675363311-3e1904dc1885?w=100&h=100&fit=crop" },
];

// --- Данные по отпускам ---
const VACATION_DATA = [
  { 
    userId: "3", 
    totalDays: 28, 
    usedDays: 14, 
    history: [
      { start: 10, end: 24, month: 5, year: 2026, type: 'annual', label: 'Ежегодный отпуск' } // Июнь (month 5 в JS - это 6 месяц)
    ]
  },
  { 
    userId: "2", 
    totalDays: 28, 
    usedDays: 2, 
    history: [
      { start: 15, end: 18, month: 6, year: 2026, type: 'day-off', label: 'Отгул' } // Июль
    ]
  },
  { 
    userId: "1", 
    totalDays: 28, 
    usedDays: 0, 
    history: [
      { start: 1, end: 14, month: 7, year: 2026, type: 'annual', label: 'Летний отдых' } // Август
    ]
  }
];

const TABS = [
  { id: "members", label: "Участники команды" },
  { id: "vacations", label: "Отпуска и отсутствия" }
];

const getRoleBadge = (role: string) => {
  if (role.includes("Lead") || role.includes("Manager")) return <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-500/10 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20">Руководство</span>;
  return <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">Специалист</span>;
};

// ============================================================================
// КОМПОНЕНТ КАЛЕНДАРЯ СО СПЛОШНЫМ ВЫДЕЛЕНИЕМ ОТПУСКОВ
// ============================================================================
const ContinuousCalendar = ({ month, year, vacations }: { month: number, year: number, vacations: any[] }) => {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const startOffset = firstDay === 0 ? 6 : firstDay - 1; // Сдвиг, чтобы неделя начиналась с понедельника
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const isDateVacation = (day: number) => {
    return vacations.find(v => v.month === month && day >= v.start && day <= v.end);
  };

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl p-6 shadow-sm">
      <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-50 uppercase tracking-widest mb-6">
        {new Date(year, month).toLocaleString('ru-RU', { month: 'long', year: 'numeric' })}
      </h3>
      <div className="grid grid-cols-7 gap-y-2 text-center">
        {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map(d => (
          <div key={d} className="text-[11px] font-bold text-zinc-400 uppercase pb-2">{d}</div>
        ))}
        
        {/* Пустые ячейки до начала месяца */}
        {Array(startOffset).fill(null).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        
        {/* Дни месяца */}
        {days.map(day => {
          const v = isDateVacation(day);
          const isStart = v && day === v.start;
          const isEnd = v && day === v.end;

          return (
            <div key={day} className="relative h-10 flex items-center justify-center">
              {/* СПЛОШНОЙ ФОН (Отрисовывается под цифрой) */}
              {v && (
                <div 
                  className={clsx(
                    "absolute inset-y-1 bg-blue-500", // inset-y-1 делает полоску чуть уже по вертикали (выглядит аккуратнее)
                    isStart ? "left-1 rounded-l-xl" : "left-0", // Если старт - закругляем левый край и даем отступ
                    isEnd ? "right-1 rounded-r-xl" : "right-0", // Если конец - закругляем правый край
                    (!isStart && !isEnd) && "inset-x-0"         // Если середина - тянем на всю ширину ячейки, чтобы соединиться с соседними
                  )} 
                />
              )}
              
              {/* САМА ЦИФРА ДНЯ */}
              <span className={clsx(
                "relative z-10 text-sm font-medium flex items-center justify-center w-8 h-8 rounded-full",
                v ? "text-white" : "text-zinc-700 dark:text-zinc-300"
              )}>
                {day}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export function Team() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("members");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVacationUser, setSelectedVacationUser] = useState("3");

  const VACATIONS_MAP = useMemo(() => {
    const map: Record<string, any> = {};
    VACATION_DATA.forEach(v => map[v.userId] = v);
    return map;
  }, []);

  const membersWithVacation = useMemo(() => {
    return TEAM_MEMBERS.filter(m => VACATIONS_MAP[m.id]);
  }, [VACATIONS_MAP]);

  const currentVacationData = VACATIONS_MAP[selectedVacationUser];
  const currentUser = TEAM_MEMBERS.find(m => m.id === selectedVacationUser);

  const filteredMembers = TEAM_MEMBERS.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    m.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 flex flex-col space-y-6 pb-10 w-full mx-auto relative min-h-0">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Команда</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">Управление участниками и график отсутствий</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск сотрудника..." 
              className="w-full md:w-64 pl-9 pr-4 py-2.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-zinc-900 dark:text-zinc-50 shadow-sm"
            />
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
        
        {/* TABS */}
        <div className="border-b border-zinc-200 dark:border-zinc-800 px-6 sm:px-10 bg-zinc-50/30 dark:bg-zinc-900/30 shrink-0">
          <div className="flex gap-8">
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
        <div className="flex-1 overflow-hidden flex flex-col">
          
          {/* Вкладка 1: Участники */}
          {activeTab === "members" && (
            <div className="p-6 sm:p-10 overflow-y-auto h-full scrollbar-hide bg-zinc-50/30 dark:bg-zinc-900/30">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMembers.map((employee) => (
                  <div 
                    key={employee.id} 
                    onClick={() => navigate(`/profile/${employee.id}`)}
                    className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800 transition-all group flex flex-col cursor-pointer relative"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <img src={employee.avatar} alt={employee.name} className="w-12 h-12 rounded-full object-cover" />
                        <div>
                          <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 text-base group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{employee.name}</h3>
                          <div className="mt-1">{getRoleBadge(employee.role)}</div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 mt-2 pt-4 border-t border-zinc-100 dark:border-zinc-800/50">
                      <div className="flex items-center text-sm text-zinc-600 dark:text-zinc-400">
                        <Mail className="w-4 h-4 mr-2 text-zinc-400 dark:text-zinc-500 shrink-0" />
                        <span className="truncate">{employee.email}</span>
                      </div>
                      <div className="flex items-center text-sm text-zinc-600 dark:text-zinc-400">
                        <Phone className="w-4 h-4 mr-2 text-zinc-400 dark:text-zinc-500 shrink-0" />
                        <span className="truncate">{employee.phone}</span>
                      </div>
                    </div>
                  </div>
                ))}
                {filteredMembers.length === 0 && (
                  <div className="col-span-full py-10 text-center text-zinc-500">Сотрудники не найдены</div>
                )}
              </div>
            </div>
          )}

          {/* Вкладка 2: Отпуска (Новый крутой дашборд) */}
          {activeTab === "vacations" && (
            <div className="flex h-full overflow-hidden">
              
              {/* Левая колонка: Список людей */}
              <div className="w-full md:w-80 border-r border-zinc-200 dark:border-zinc-800 flex flex-col bg-zinc-50/30 dark:bg-zinc-900/30 shrink-0">
                <div className="p-5 border-b border-zinc-200 dark:border-zinc-800">
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                    <CalendarIcon className="w-4 h-4" /> В отпуске скоро
                  </p>
                </div>
                <div className="flex-1 overflow-y-auto p-3 space-y-1">
                  {membersWithVacation.map(m => (
                    <button
                      key={m.id}
                      onClick={() => setSelectedVacationUser(m.id)}
                      // ИСПРАВЛЕНИЕ ПРЫЖКОВ: Задаем border border-transparent для неактивных кнопок
                      className={clsx(
                        "w-full flex items-center gap-3 p-3 rounded-xl transition-all cursor-pointer text-left border",
                        selectedVacationUser === m.id 
                          ? "bg-blue-50 dark:bg-blue-500/10 border-blue-100 dark:border-blue-500/20 shadow-sm" 
                          : "border-transparent hover:bg-white dark:hover:bg-zinc-800"
                      )}
                    >
                      <img src={m.avatar} className="w-10 h-10 rounded-full object-cover shrink-0" alt="" />
                      <div className="flex-1 min-w-0">
                        <p className={clsx(
                          "text-sm font-semibold truncate transition-colors", 
                          selectedVacationUser === m.id ? "text-blue-900 dark:text-blue-300" : "text-zinc-900 dark:text-zinc-50"
                        )}>
                          {m.name}
                        </p>
                        <p className={clsx(
                          "text-xs font-medium truncate mt-0.5",
                          selectedVacationUser === m.id ? "text-blue-600 dark:text-blue-400" : "text-zinc-500 dark:text-zinc-400"
                        )}>
                          {VACATIONS_MAP[m.id].history[0].label}
                        </p>
                      </div>
                      <ChevronRight className={clsx("w-4 h-4 transition-colors shrink-0", selectedVacationUser === m.id ? "text-blue-500" : "text-zinc-300")} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Правая колонка: Детали */}
              <div className="flex-1 overflow-y-auto p-6 sm:p-10 bg-zinc-50/50 dark:bg-zinc-950/20">
                {currentUser && currentVacationData && (
                  <div className="max-w-4xl mx-auto space-y-8">
                    
                    {/* Header: Баланс */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                      <div className="flex items-center gap-5">
                         <img src={currentUser.avatar} className="w-16 h-16 rounded-full object-cover border border-zinc-100 dark:border-zinc-800" alt="" />
                         <div>
                            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">{currentUser.name}</h2>
                            <p className="text-zinc-500 text-sm mt-0.5">{currentUser.role}</p>
                         </div>
                      </div>
                      <div className="flex items-center gap-4 border-l border-zinc-100 dark:border-zinc-800 pl-6">
                        <div className="text-center">
                          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Использовано</p>
                          <p className="text-xl font-bold text-zinc-900 dark:text-zinc-50">{currentVacationData.usedDays} <span className="text-sm font-medium text-zinc-400">дн.</span></p>
                        </div>
                        <div className="w-px h-8 bg-zinc-100 dark:bg-zinc-800" />
                        <div className="text-center">
                          <p className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-1">Остаток</p>
                          <p className="text-xl font-bold text-blue-600 dark:text-blue-400">{currentVacationData.totalDays - currentVacationData.usedDays} <span className="text-sm font-medium text-blue-400/50">дн.</span></p>
                        </div>
                      </div>
                    </div>

                    {/* Ближайший отпуск (Крупно) */}
                    {currentVacationData.history.length > 0 && (
                      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-500/10 dark:to-indigo-500/10 border border-blue-100 dark:border-blue-500/20 p-6 rounded-3xl flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center rounded-2xl shrink-0">
                            <Palmtree className="w-6 h-6" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">Ближайший отпуск</p>
                            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                              {currentVacationData.history[0].start} — {currentVacationData.history[0].end} {new Date(currentVacationData.history[0].year, currentVacationData.history[0].month).toLocaleString('ru-RU', { month: 'long' })}
                            </h3>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{currentVacationData.history[0].end - currentVacationData.history[0].start + 1}</p>
                          <p className="text-xs font-medium text-blue-600/70 dark:text-blue-400/70 uppercase">Дней</p>
                        </div>
                      </div>
                    )}

                    {/* Сплошные Календари */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                      <ContinuousCalendar month={5} year={2026} vacations={currentVacationData.history} /> {/* Июнь */}
                      <ContinuousCalendar month={6} year={2026} vacations={currentVacationData.history} /> {/* Июль */}
                      <ContinuousCalendar month={7} year={2026} vacations={currentVacationData.history} /> {/* Август */}
                    </div>

                  </div>
                )}
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}