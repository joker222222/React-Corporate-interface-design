import { useState, useMemo } from "react";
import { 
  FileText, 
  Search, 
  Plus, 
  Filter, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  MoreHorizontal,
  Download,
  Eye,
  Trash2,
  Share2,
  ChevronLeft,
  ChevronRight,
  X,
  LayoutTemplate,
  PlusCircle,
  Calendar
} from "lucide-react";
import { clsx } from "clsx";

// --- ТИПЫ ДЛЯ ШАБЛОНОВ ---
type FieldType = "text" | "number" | "date";

interface TemplateField {
  id: string;
  name: string;
  type: FieldType;
}

interface Template {
  id: string;
  name: string;
  fields: TemplateField[];
}

const DEFAULT_TEMPLATES: Template[] = [
  { 
    id: "t1", 
    name: "Справка с места работы", 
    fields: [
      { id: "f_dest", name: "Место требования", type: "text" }
    ] 
  },
  { 
    id: "t2", 
    name: "Заявление на ежегодный отпуск", 
    fields: [
      { id: "f_start", name: "Дата начала отпуска", type: "date" },
      { id: "f_days", name: "Количество дней", type: "number" }
    ] 
  },
  { id: "t3", name: "Свободная служебная записка", fields: [] }
];

// Оставили только базовые табы
const TABS = [
  { id: "all", label: "Все документы" },
  { id: "my", label: "Мои документы" }
];

// Списки для фильтров
const DOC_TYPES = ["Все", "Договор", "Приказ", "Счет", "Заявление", "Акт", "Записка"];
const DOC_STATUSES = [
  { id: "all", label: "Все статусы" },
  { id: "review", label: "На согласовании" },
  { id: "assigned", label: "Назначено" },
  { id: "progress", label: "В процессе" },
  { id: "approved", label: "Подписан" },
  { id: "rejected", label: "Отклонен" }
];

const DOCUMENTS = [
  { id: "DOC-2026-045", name: "Договор на оказание услуг №45", type: "Договор", date: "14 апр 2026", author: "Иванов И.И.", status: "review", statusLabel: "На согласовании" },
  { id: "DOC-2026-044", name: "Приказ о премировании сотрудников", type: "Приказ", date: "12 апр 2026", author: "Смирнов А.В.", status: "assigned", statusLabel: "Назначено" },
  { id: "DOC-2026-043", name: "Счет-фактура от ООО ТехПром", type: "Счет", date: "10 апр 2026", author: "Петров С.Н.", status: "progress", statusLabel: "В процессе" },
  { id: "DOC-2026-042", name: "Заявление на отпуск (Петров С.Н.)", type: "Заявление", date: "09 апр 2026", author: "Петров С.Н.", status: "approved", statusLabel: "Подписан", isMy: true },
  { id: "DOC-2026-041", name: "Акт выполненных работ по этапу 2", type: "Акт", date: "08 апр 2026", author: "Сидорова Е.А.", status: "rejected", statusLabel: "Отклонен" },
  { id: "DOC-2026-040", name: "Дополнительное соглашение №12", type: "Договор", date: "05 апр 2026", author: "Иванов И.И.", status: "approved", statusLabel: "Подписан" },
  { id: "DOC-2026-039", name: "Заявление на увольнение", type: "Заявление", date: "04 апр 2026", author: "Тестовый Т.Т.", status: "progress", statusLabel: "В процессе" },
  { id: "DOC-2026-038", name: "Служебная записка", type: "Записка", date: "02 апр 2026", author: "Алексеев А.А.", status: "review", statusLabel: "На согласовании" },
  { id: "DOC-2026-037", name: "Приказ о назначении", type: "Приказ", date: "01 апр 2026", author: "Смирнов А.В.", status: "approved", statusLabel: "Подписан" },
];

function getStatusBadge(status: string, label: string) {
  const styles: Record<string, string> = {
    review: "bg-amber-100 text-amber-800 dark:bg-amber-500/10 dark:text-amber-400 border-amber-200 dark:border-amber-500/20",
    assigned: "bg-blue-100 text-blue-800 dark:bg-blue-500/10 dark:text-blue-400 border-blue-200 dark:border-blue-500/20",
    progress: "bg-indigo-100 text-indigo-800 dark:bg-indigo-500/10 dark:text-indigo-400 border-indigo-200 dark:border-indigo-500/20",
    approved: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20",
    rejected: "bg-red-100 text-red-800 dark:bg-red-500/10 dark:text-red-400 border-red-200 dark:border-red-500/20",
  };
  
  const icons: Record<string, React.ReactNode> = {
    review: <Clock className="w-3.5 h-3.5 mr-1" />,
    assigned: <AlertCircle className="w-3.5 h-3.5 mr-1" />,
    progress: <Clock className="w-3.5 h-3.5 mr-1" />,
    approved: <CheckCircle2 className="w-3.5 h-3.5 mr-1" />,
    rejected: <AlertCircle className="w-3.5 h-3.5 mr-1" />,
  };
  
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border ${styles[status]}`}>
      {icons[status]}
      {label}
    </span>
  );
}

export function Documents() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  
  // --- СОСТОЯНИЯ ФИЛЬТРОВ ---
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [filterType, setFilterType] = useState("Все");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDate, setFilterDate] = useState("");

  // --- СОСТОЯНИЯ ШАБЛОНОВ ---
  const [templates, setTemplates] = useState<Template[]>(DEFAULT_TEMPLATES);
  
  // --- СОСТОЯНИЯ МОДАЛОК ---
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedTemplateId, setSelectedTemplateId] = useState(DEFAULT_TEMPLATES[0].id);
  const [documentComment, setDocumentComment] = useState("");
  const [dynamicValues, setDynamicValues] = useState<Record<string, string>>({});

  const [isTemplateBuilderOpen, setIsTemplateBuilderOpen] = useState(false);
  const [newTemplateName, setNewTemplateName] = useState("");
  const [newTemplateFields, setNewTemplateFields] = useState<TemplateField[]>([]);

  const currentTemplate = useMemo(() => 
    templates.find(t => t.id === selectedTemplateId) || templates[0], 
  [templates, selectedTemplateId]);

  // --- ЛОГИКА ФИЛЬТРАЦИИ ---
  const filteredDocs = DOCUMENTS.filter(doc => {
    // 1. Табы
    const matchesTab = activeTab === "all" ? true : (doc.isMy || doc.author === "Петров С.Н.");
    // 2. Поиск по тексту
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doc.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.id.toLowerCase().includes(searchQuery.toLowerCase());
    // 3. Выпадающие фильтры
    const matchesType = filterType === "Все" ? true : doc.type === filterType;
    const matchesStatus = filterStatus === "all" ? true : doc.status === filterStatus;
    const matchesDate = filterDate ? doc.date.toLowerCase().includes(filterDate.toLowerCase()) : true;

    return matchesTab && matchesSearch && matchesType && matchesStatus && matchesDate;
  });

  // Изменен лимит на 8
  const ITEMS_PER_PAGE = 8;
  const paginatedDocs = filteredDocs.slice(0, ITEMS_PER_PAGE);

  const handleClearFilters = () => {
    setFilterType("Все");
    setFilterStatus("all");
    setFilterDate("");
    setIsFiltersOpen(false);
  };

  const handleCreateDocument = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Запрос документа:", { templateId: selectedTemplateId, dynamicValues, comment: documentComment });
    setIsCreateModalOpen(false);
    setDocumentComment("");
    setDynamicValues({});
  };

  const handleAddFieldToTemplate = () => {
    setNewTemplateFields([...newTemplateFields, { id: `f_${Date.now()}`, name: "", type: "text" }]);
  };

  const handleRemoveFieldFromTemplate = (id: string) => {
    setNewTemplateFields(newTemplateFields.filter(f => f.id !== id));
  };

  const handleUpdateTemplateField = (id: string, key: keyof TemplateField, value: string) => {
    setNewTemplateFields(newTemplateFields.map(f => f.id === id ? { ...f, [key]: value } : f));
  };

  const handleSaveTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTemplateName.trim()) return;
    const newTemplate: Template = {
      id: `t_${Date.now()}`,
      name: newTemplateName,
      fields: newTemplateFields.filter(f => f.name.trim() !== "")
    };
    setTemplates([...templates, newTemplate]);
    setIsTemplateBuilderOpen(false);
    setNewTemplateName("");
    setNewTemplateFields([]);
  };

  return (
    <div className="flex-1 flex flex-col space-y-6 pb-10 w-full mx-auto relative" onClick={() => setActiveMenuId(null)}>
      
      {/* HEADER */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Документы</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">Управление документооборотом компании</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 relative">
          <div className="relative w-full sm:w-auto">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск документа..." 
              className="w-full sm:w-64 pl-9 pr-4 py-2.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-zinc-900 dark:text-zinc-50 shadow-sm"
            />
          </div>
          
          <button 
            onClick={() => setIsTemplateBuilderOpen(true)}
            className="flex-1 sm:flex-none items-center justify-center gap-2 px-4 py-2.5 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors shadow-sm cursor-pointer whitespace-nowrap hidden sm:flex"
            title="Конструктор шаблонов"
          >
            <LayoutTemplate className="w-4 h-4" />
            <span>Шаблон</span>
          </button>

          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 dark:bg-blue-500 rounded-xl text-sm font-medium text-white hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors shadow-sm shadow-blue-500/20 cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Создать / Запросить</span>
          </button>
        </div>
      </div>

      {/* TABLE AREA */}
      <div className="flex-1 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        {/* Tabs and Filters */}
        <div className="border-b border-zinc-200 dark:border-zinc-800 px-6 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-zinc-50/30 dark:bg-zinc-900/30 shrink-0">
          <div className="flex gap-6 overflow-x-auto scrollbar-hide -mb-px">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={clsx(
                  "py-4 text-sm font-medium transition-colors relative whitespace-nowrap cursor-pointer",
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
          
          <div className="relative pb-3 sm:pb-0">
            <button 
              onClick={() => setIsFiltersOpen(!isFiltersOpen)}
              className={clsx(
                "flex items-center gap-2 px-3 py-1.5 text-sm font-medium border rounded-lg transition-colors cursor-pointer",
                isFiltersOpen || filterType !== "Все" || filterStatus !== "all" || filterDate !== ""
                  ? "bg-blue-50 border-blue-200 text-blue-600 dark:bg-blue-500/10 dark:border-blue-500/30 dark:text-blue-400"
                  : "bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50"
              )}
            >
              <Filter className="w-4 h-4" />
              <span>Фильтры</span>
              {(filterType !== "Все" || filterStatus !== "all" || filterDate !== "") && (
                <span className="w-2 h-2 rounded-full bg-blue-500 absolute -top-1 -right-1"></span>
              )}
            </button>

            {/* Выпадающее меню фильтров */}
            {isFiltersOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setIsFiltersOpen(false)} />
                <div className="absolute right-0 top-full mt-2 w-72 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 z-20 p-5 flex flex-col gap-4">
                  
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Статус документа</label>
                    <select 
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:border-blue-500 cursor-pointer text-zinc-900 dark:text-zinc-50"
                    >
                      {DOC_STATUSES.map(status => (
                        <option key={status.id} value={status.id}>{status.label}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Тип документа</label>
                    <select 
                      value={filterType}
                      onChange={(e) => setFilterType(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:border-blue-500 cursor-pointer text-zinc-900 dark:text-zinc-50"
                    >
                      {DOC_TYPES.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Месяц / Год</label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                      <input 
                        type="text" 
                        value={filterDate}
                        onChange={(e) => setFilterDate(e.target.value)}
                        placeholder="Например: апр 2026"
                        className="w-full pl-9 pr-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:border-blue-500 text-zinc-900 dark:text-zinc-50"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800/50 mt-1">
                    <button 
                      onClick={handleClearFilters}
                      className="flex-1 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-xl transition-colors cursor-pointer"
                    >
                      Сбросить
                    </button>
                    <button 
                      onClick={() => setIsFiltersOpen(false)}
                      className="flex-1 py-2 text-sm font-medium text-white bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 rounded-xl transition-colors cursor-pointer"
                    >
                      Применить
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto flex-1 min-h-[400px]">
          <table className="w-full text-left text-sm whitespace-nowrap min-w-[800px]">
            <thead className="bg-zinc-50/50 dark:bg-zinc-900/50 text-zinc-500 dark:text-zinc-400 font-medium border-b border-zinc-100 dark:border-zinc-800/50">
              <tr>
                <th className="px-6 py-4 font-medium uppercase tracking-wider text-xs">ID / Название</th>
                <th className="px-6 py-4 font-medium uppercase tracking-wider text-xs">Тип</th>
                <th className="px-6 py-4 font-medium uppercase tracking-wider text-xs">Автор</th>
                <th className="px-6 py-4 font-medium uppercase tracking-wider text-xs">Дата</th>
                <th className="px-6 py-4 font-medium uppercase tracking-wider text-xs">Статус</th>
                <th className="px-6 py-4 font-medium uppercase tracking-wider text-xs text-right">Действия</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/50 text-zinc-700 dark:text-zinc-300">
              {paginatedDocs.length > 0 ? (
                paginatedDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-zinc-50/80 dark:hover:bg-zinc-800/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-medium text-zinc-900 dark:text-zinc-50 truncate max-w-[250px] md:max-w-xs">{doc.name}</span>
                        <span className="text-xs text-zinc-500 dark:text-zinc-400">{doc.id}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">{doc.type}</span>
                    </td>
                    <td className="px-6 py-4">{doc.author}</td>
                    <td className="px-6 py-4">{doc.date}</td>
                    <td className="px-6 py-4">{getStatusBadge(doc.status, doc.statusLabel)}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 relative">
                        <button onClick={() => window.open(`/preview/${doc.id}`, '_blank')} className="p-2 rounded-lg text-zinc-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-colors cursor-pointer" title="Просмотр">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-lg text-zinc-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-colors cursor-pointer" title="Скачать">
                          <Download className="w-4 h-4" />
                        </button>
                        <div className="relative">
                          <button 
                            onClick={(e) => { e.stopPropagation(); setActiveMenuId(activeMenuId === doc.id ? null : doc.id); }}
                            className="p-2 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer" 
                          >
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                          {activeMenuId === doc.id && (
                            <div className="absolute right-0 top-full mt-1 w-48 bg-white dark:bg-zinc-800 rounded-xl shadow-lg border border-zinc-200 dark:border-zinc-700 z-50 py-1" onClick={e => e.stopPropagation()}>
                              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors cursor-pointer"><Share2 className="w-4 h-4" /> Поделиться</button>
                              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors cursor-pointer"><Trash2 className="w-4 h-4" /> Удалить</button>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-zinc-500 dark:text-zinc-400">Документы не найдены</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-center relative bg-zinc-50/50 dark:bg-zinc-900/50 shrink-0 min-h-[68px]">
           <span className="text-sm text-zinc-500 dark:text-zinc-400 absolute left-4 sm:left-6 hidden sm:block">Показано 1-{paginatedDocs.length} из {filteredDocs.length}</span>
           <div className="flex items-center gap-1">
             <button className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"><ChevronLeft className="w-5 h-5" /></button>
             <button className="w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400 cursor-pointer">1</button>
             <button className="w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800 cursor-pointer">2</button>
             <span className="px-1 text-zinc-400">...</span>
             <button className="w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800 cursor-pointer">8</button>
             <button className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"><ChevronRight className="w-5 h-5" /></button>
           </div>
        </div>
      </div>

      {/* МОДАЛКА: СОЗДАНИЕ ЗАПРОСА */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-5 border-b border-zinc-100 dark:border-zinc-800/50 flex items-center justify-between shrink-0">
              <div>
                <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Создание документа</h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">Выберите шаблон и заполните данные</p>
              </div>
              <button onClick={() => setIsCreateModalOpen(false)} className="p-2 rounded-xl text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1 scrollbar-hide">
              <form id="create-doc-form" onSubmit={handleCreateDocument} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Тип документа (Шаблон)</label>
                  <select 
                    value={selectedTemplateId} 
                    onChange={e => {
                      setSelectedTemplateId(e.target.value);
                      setDynamicValues({});
                    }}
                    className="w-full px-3 py-2.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-zinc-900 dark:text-zinc-50 cursor-pointer"
                  >
                    {templates.map(template => (
                      <option key={template.id} value={template.id}>{template.name}</option>
                    ))}
                  </select>
                </div>

                {currentTemplate.fields.length > 0 && (
                  <div className="space-y-4 p-4 bg-zinc-50/50 dark:bg-zinc-800/20 rounded-2xl border border-zinc-100 dark:border-zinc-800">
                    {currentTemplate.fields.map(field => (
                      <div key={field.id} className="space-y-1.5">
                        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{field.name}</label>
                        <input 
                          type={field.type}
                          required
                          value={dynamicValues[field.id] || ""}
                          onChange={(e) => setDynamicValues({...dynamicValues, [field.id]: e.target.value})}
                          className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-zinc-900 dark:text-zinc-50"
                          placeholder={field.type === 'date' ? '' : 'Введите значение...'}
                        />
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Дополнительный комментарий <span className="text-zinc-400 font-normal">(необязательно)</span></label>
                  <textarea 
                    value={documentComment} 
                    onChange={e => setDocumentComment(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-zinc-900 dark:text-zinc-50 resize-none"
                    placeholder="Например: Прошу подготовить справку для визы..."
                  />
                </div>
              </form>
            </div>
            
            <div className="p-6 border-t border-zinc-100 dark:border-zinc-800/50 flex items-center justify-end gap-3 shrink-0 bg-zinc-50/50 dark:bg-zinc-900/50">
              <button type="button" onClick={() => setIsCreateModalOpen(false)} className="px-4 py-2 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors cursor-pointer">Отмена</button>
              <button form="create-doc-form" type="submit" className="px-4 py-2 bg-blue-600 dark:bg-blue-500 rounded-xl text-sm font-medium text-white hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors shadow-sm cursor-pointer">Создать запрос</button>
            </div>
          </div>
        </div>
      )}

      {/* МОДАЛКА: КОНСТРУКТОР ШАБЛОНОВ (АДМИН) */}
      {isTemplateBuilderOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl w-full max-w-xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-5 border-b border-zinc-100 dark:border-zinc-800/50 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 flex items-center justify-center">
                  <LayoutTemplate className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Конструктор шаблона</h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">Настройте поля для нового типа документа</p>
                </div>
              </div>
              <button onClick={() => setIsTemplateBuilderOpen(false)} className="p-2 rounded-xl text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1 scrollbar-hide">
              <form id="template-builder-form" onSubmit={handleSaveTemplate} className="space-y-6">
                
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Название шаблона <span className="text-red-500">*</span></label>
                  <input 
                    type="text" required
                    value={newTemplateName} 
                    onChange={e => setNewTemplateName(e.target.value)}
                    className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-zinc-900 dark:text-zinc-50"
                    placeholder="Например: Заявление на командировку"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Дополнительные поля</label>
                  </div>

                  {newTemplateFields.length === 0 ? (
                    <div className="border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center">
                      <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-3">В этом шаблоне пока нет дополнительных полей.</p>
                      <button type="button" onClick={handleAddFieldToTemplate} className="flex items-center gap-2 text-sm font-medium text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors cursor-pointer">
                        <PlusCircle className="w-4 h-4" /> Добавить первое поле
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {newTemplateFields.map((field) => (
                        <div key={field.id} className="flex items-start gap-3 p-3 bg-zinc-50 dark:bg-zinc-800/30 border border-zinc-200 dark:border-zinc-800 rounded-2xl">
                          <div className="flex-1 space-y-3 sm:space-y-0 sm:flex sm:gap-3">
                            <div className="flex-1 space-y-1">
                              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 ml-1">Название поля</span>
                              <input 
                                type="text" required
                                value={field.name}
                                onChange={(e) => handleUpdateTemplateField(field.id, "name", e.target.value)}
                                placeholder="Например: Цель поездки"
                                className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:border-violet-500/50 text-zinc-900 dark:text-zinc-50"
                              />
                            </div>
                            <div className="sm:w-40 space-y-1">
                              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 ml-1">Тип данных</span>
                              <select 
                                value={field.type}
                                onChange={(e) => handleUpdateTemplateField(field.id, "type", e.target.value as FieldType)}
                                className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:border-violet-500/50 text-zinc-900 dark:text-zinc-50 cursor-pointer"
                              >
                                <option value="text">Текст</option>
                                <option value="number">Число</option>
                                <option value="date">Дата</option>
                              </select>
                            </div>
                          </div>
                          <button 
                            type="button" 
                            onClick={() => handleRemoveFieldFromTemplate(field.id)}
                            className="p-2 mt-5 text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-colors cursor-pointer"
                            title="Удалить поле"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                      
                      <button type="button" onClick={handleAddFieldToTemplate} className="w-full py-3 flex items-center justify-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-violet-600 dark:hover:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-500/10 border border-dashed border-zinc-200 dark:border-zinc-700 rounded-2xl transition-colors cursor-pointer">
                        <Plus className="w-4 h-4" /> Добавить еще поле
                      </button>
                    </div>
                  )}
                </div>
              </form>
            </div>
            
            <div className="p-6 border-t border-zinc-100 dark:border-zinc-800/50 flex items-center justify-end gap-3 shrink-0 bg-zinc-50/50 dark:bg-zinc-900/50">
              <button type="button" onClick={() => setIsTemplateBuilderOpen(false)} className="px-4 py-2 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors cursor-pointer">Отмена</button>
              <button form="template-builder-form" type="submit" className="px-4 py-2 bg-violet-600 dark:bg-violet-500 rounded-xl text-sm font-medium text-white hover:bg-violet-700 dark:hover:bg-violet-600 transition-colors shadow-sm cursor-pointer">Сохранить шаблон</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}