import { useParams, useNavigate, Link } from "react-router";
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageSquare, 
  ChevronLeft,
  Briefcase
} from "lucide-react";

// Берем те же моковые данные, что и в Company (в идеале они потом будут приходить с бэкенда)
const EMPLOYEES_DB = [
  { id: "root_1", name: "Виктор Громов", role: "Генеральный директор", email: "v.gromov@project-support.ru", phone: "+7 (999) 000-00-01", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop" },
  { id: "dept_1", name: "Алексей Смирнов", role: "Технический директор", email: "a.smirnov@project-support.ru", phone: "+7 (999) 123-45-67", avatar: "https://images.unsplash.com/photo-1554765345-6ad6a5417cde?w=400&h=400&fit=crop" },
  { id: "emp_1", name: "Иван Макаров", role: "Backend Разработчик", email: "i.makarov@project-support.ru", phone: "+7 (999) 345-67-89", avatar: "https://images.unsplash.com/photo-1716703742354-c3c45ecc3b27?w=400&h=400&fit=crop" },
  { id: "emp_2", name: "Сергей Волков", role: "Frontend Разработчик", email: "s.volkov@project-support.ru", phone: "+7 (999) 444-55-66", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=400&fit=crop" },
  { id: "dept_2", name: "Анна Лебедева", role: "HR Директор", email: "a.lebedeva@project-support.ru", phone: "+7 (999) 234-56-78", avatar: "https://images.unsplash.com/photo-1649589244330-09ca58e4fa64?w=400&h=400&fit=crop" },
  { id: "emp_3", name: "Елена Сидорова", role: "HR Менеджер", email: "e.sidorova@project-support.ru", phone: "+7 (999) 456-78-90", avatar: "https://images.unsplash.com/photo-1622675363311-3e1904dc1885?w=400&h=400&fit=crop" },
];

export function EmployeeProfile() {
  const { id } = useParams(); // Получаем ID из URL (например, "root_1")
  const navigate = useNavigate();

  // Ищем сотрудника в нашей базе
  const employee = EMPLOYEES_DB.find(emp => emp.id === id);

  // Если сотрудник не найден (например, кривая ссылка)
  if (!employee) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-zinc-500">
        <p className="text-xl font-medium mb-4">Сотрудник не найден</p>
        <Link to="/company" className="text-blue-600 hover:underline flex items-center gap-2">
          <ChevronLeft className="w-4 h-4" /> Вернуться к списку
        </Link>
      </div>
    );
  }

  // Обработчик перехода в чат
  const handleWriteMessage = () => {
    // Перекидываем в чат, передавая ID пользователя параметром
    navigate(`/chat?user=${employee.id}`);
  };

  return (
    <div className="flex-1 flex flex-col space-y-6 pb-10 w-full mx-auto relative">
      
      <div>
        <Link to="/company" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-50 mb-4 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Назад к компании
        </Link>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        {/* Шапка профиля */}
        <div className="p-6 sm:px-10 py-8 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            
            <img 
              src={employee.avatar} 
              alt={employee.name} 
              className="w-32 h-32 rounded-full object-cover border-4 border-zinc-50 dark:border-zinc-800 shadow-md"
            />
            
            <div className="flex-1 text-center md:text-left flex flex-col justify-center mt-2">
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">{employee.name}</h1>
              <p className="text-zinc-500 dark:text-zinc-400 mt-1 font-medium text-lg flex items-center justify-center md:justify-start gap-2">
                <Briefcase className="w-4 h-4" /> {employee.role}
              </p>
            </div>

            {/* Кнопка "Написать сообщение" */}
            <div className="mt-4 md:mt-6">
              <button 
                onClick={handleWriteMessage}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 dark:bg-blue-500 rounded-xl text-sm font-medium text-white hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors shadow-sm shadow-blue-500/20 cursor-pointer"
              >
                <MessageSquare className="w-5 h-5" />
                Написать сообщение
              </button>
            </div>

          </div>
        </div>

        {/* Контактная информация */}
        <div className="p-6 sm:px-10 bg-zinc-50/30 dark:bg-zinc-900/30">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-6">Контактная информация</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="bg-white dark:bg-zinc-800/50 p-5 rounded-2xl border border-zinc-200 dark:border-zinc-700/50 flex items-start gap-4">
              <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">Email</p>
                <a href={`mailto:${employee.email}`} className="text-sm text-blue-600 dark:text-blue-400 hover:underline mt-0.5 inline-block">
                  {employee.email}
                </a>
              </div>
            </div>

            <div className="bg-white dark:bg-zinc-800/50 p-5 rounded-2xl border border-zinc-200 dark:border-zinc-700/50 flex items-start gap-4">
              <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">Рабочий телефон</p>
                <a href={`tel:${employee.phone}`} className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 mt-0.5 inline-block">
                  {employee.phone}
                </a>
              </div>
            </div>

            <div className="bg-white dark:bg-zinc-800/50 p-5 rounded-2xl border border-zinc-200 dark:border-zinc-700/50 flex items-start gap-4 md:col-span-2">
              <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">Расположение</p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">Главный офис, 3 этаж, Open Space</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}