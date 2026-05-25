import { useState, useMemo } from "react";
import { useNavigate } from "react-router";
import { 
  Search, 
  Plus, 
  MoreHorizontal,
  Mail,
  Phone,
  ShieldAlert,
  User as UserIcon,
  X,
  Edit2,
  Trash2,
  ChevronRight,
  ChevronDown,
  AlertCircle,
  Users
} from "lucide-react";
import { clsx } from "clsx";
// --- MOCK ДАННЫЕ БАЗЫ (Плоский список всех сотрудников) ---
const INITIAL_ALL_EMPLOYEES = [
  { id: "root_1", name: "Виктор Громов", role: "Генеральный директор", email: "v.gromov@project-support.ru", phone: "+7 (999) 000-00-01", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop" },
  { id: "dept_1", name: "Алексей Смирнов", role: "Технический директор", email: "a.smirnov@project-support.ru", phone: "+7 (999) 123-45-67", avatar: "https://images.unsplash.com/photo-1554765345-6ad6a5417cde?w=100&h=100&fit=crop" },
  { id: "emp_1", name: "Иван Макаров", role: "Backend Разработчик", email: "i.makarov@project-support.ru", phone: "+7 (999) 345-67-89", avatar: "https://images.unsplash.com/photo-1716703742354-c3c45ecc3b27?w=100&h=100&fit=crop" },
  { id: "emp_2", name: "Сергей Волков", role: "Frontend Разработчик", email: "s.volkov@project-support.ru", phone: "+7 (999) 444-55-66", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop" },
  { id: "dept_2", name: "Анна Лебедева", role: "HR Директор", email: "a.lebedeva@project-support.ru", phone: "+7 (999) 234-56-78", avatar: "https://images.unsplash.com/photo-1649589244330-09ca58e4fa64?w=100&h=100&fit=crop" },
  { id: "emp_3", name: "Елена Сидорова", role: "HR Менеджер", email: "e.sidorova@project-support.ru", phone: "+7 (999) 456-78-90", avatar: "https://images.unsplash.com/photo-1622675363311-3e1904dc1885?w=100&h=100&fit=crop" },
  // Нераспределенный сотрудник (его нет в дереве по умолчанию)
  { id: "emp_new", name: "Дмитрий Новиков", role: "Сотрудник", email: "d.novikov@project-support.ru", phone: "+7 (999) 111-22-33", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop" },
];

const VIEW_TABS = [
  { id: "list", label: "Список сотрудников" }
];


const getRoleBadge = (role: string) => {
  if (role.includes("директор")) return <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-rose-100 text-rose-800 dark:bg-rose-500/10 dark:text-rose-400 border border-rose-200 dark:border-rose-500/20"><ShieldAlert className="w-3 h-3 mr-1" />{role}</span>;
  if (role.includes("Менеджер")) return <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-500/10 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20"><Users className="w-3 h-3 mr-1" />{role}</span>;
  return <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700"><UserIcon className="w-3 h-3 mr-1" />{role}</span>;
};

// ==========================================
// ОСНОВНОЙ КОМПОНЕНТ
// ==========================================
export function Company() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'list' | 'tree'>('list');
  const [searchQuery, setSearchQuery] = useState("");
  
  // Базовые состояния
  const [allEmployees, setAllEmployees] = useState(INITIAL_ALL_EMPLOYEES);
  // UI Состояния
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  // Форма добавления нового сотрудника
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", phone: "", role: "Сотрудник"
  });

  const handleAddEmployeeToDatabase = (e: React.FormEvent) => {
    e.preventDefault();
    const newEmployee = {
      id: `emp_${Date.now()}`,
      name: `${formData.firstName} ${formData.lastName}`,
      role: formData.role,
      email: formData.email,
      phone: formData.phone,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
    };
    
    setAllEmployees([...allEmployees, newEmployee]);
    setIsAddModalOpen(false);
    setFormData({ firstName: "", lastName: "", email: "", phone: "", role: "Сотрудник" });
  };

  const filteredEmployeesList = allEmployees.filter(emp => 
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 flex flex-col space-y-6 pb-10 w-full mx-auto relative">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Компания</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">Сотрудники и организационная структура</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-auto">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск сотрудника..." 
              className="w-full sm:w-64 pl-9 pr-4 py-2.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-zinc-900 dark:text-zinc-50 shadow-sm"
            />
          </div>
          
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 dark:bg-blue-500 rounded-xl text-sm font-medium text-white hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors shadow-sm shadow-blue-500/20 cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Добавить</span>
          </button>
        </div>
      </div>

      <div className="flex-1 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        
        {/* ТАБЫ */}
        <div className="border-b border-zinc-200 dark:border-zinc-800 px-6 sm:px-10 overflow-x-auto scrollbar-hide shrink-0">
          <div className="flex gap-6 min-w-max">
            {VIEW_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setViewMode(tab.id as 'list' | 'tree')}
                className={clsx(
                  "py-4 text-sm font-medium transition-colors relative cursor-pointer",
                  viewMode === tab.id 
                    ? "text-blue-600 dark:text-blue-400" 
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50"
                )}
              >
                {tab.label}
                {viewMode === tab.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400 rounded-t-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* КОНТЕНТ */}
        <div className="p-6 sm:px-10 overflow-y-auto flex-1 min-h-[500px] bg-zinc-50/30 dark:bg-zinc-900/30">
          {viewMode === 'list' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filteredEmployeesList.length > 0 ? filteredEmployeesList.map((employee) => (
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
              )) : (
                <div className="col-span-full py-12 text-center text-zinc-500 dark:text-zinc-400">
                  Сотрудники не найдены
                </div>
              )}
            </div>
          ) : null /* TODO: Дерево сотрудников */}
        </div>
      </div>

      {/* МОДАЛКА: СОЗДАНИЕ СОТРУДНИКА (В БАЗУ) */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-zinc-900/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-5 border-b border-zinc-100 dark:border-zinc-800/50 flex items-center justify-between shrink-0">
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Добавление сотрудника</h2>
              <button onClick={() => setIsAddModalOpen(false)} className="p-2 rounded-xl text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1 scrollbar-hide">
              <form id="add-employee-form" onSubmit={handleAddEmployeeToDatabase} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Имя</label>
                    <input 
                      type="text" required
                      value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})}
                      className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-zinc-900 dark:text-zinc-50"
                      placeholder="Иван"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Фамилия</label>
                    <input 
                      type="text" required
                      value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})}
                      className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-zinc-900 dark:text-zinc-50"
                      placeholder="Иванов"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Почта</label>
                  <input 
                    type="email" required
                    value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-zinc-900 dark:text-zinc-50"
                    placeholder="i.ivanov@project-support.ru"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Телефон</label>
                  <input 
                    type="tel" required
                    value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-zinc-900 dark:text-zinc-50"
                    placeholder="+7 (999) 000-00-00"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Роль в системе</label>
                  <select 
                    value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}
                    className="w-full px-3 py-2.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-zinc-900 dark:text-zinc-50 cursor-pointer"
                  >
                    <option value="Сотрудник">Сотрудник</option>
                    <option value="Менеджер">Менеджер</option>
                    <option value="Администратор">Администратор</option>
                  </select>
                </div>
              </form>
            </div>
            
            <div className="p-6 border-t border-zinc-100 dark:border-zinc-800/50 flex items-center justify-end gap-3 shrink-0 bg-zinc-50/50 dark:bg-zinc-900/50">
              <button 
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="px-4 py-2 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
              >
                Отмена
              </button>
              <button 
                form="add-employee-form"
                type="submit"
                className="px-4 py-2 bg-blue-600 dark:bg-blue-500 rounded-xl text-sm font-medium text-white hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors shadow-sm shadow-blue-500/20 cursor-pointer"
              >
                Добавить
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}