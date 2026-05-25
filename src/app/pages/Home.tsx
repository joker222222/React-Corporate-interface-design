import { Link } from "react-router";
import { 
  Building2, 
  Users, 
  MapPin, 
  Newspaper, 
  Coffee,
  MessageSquare,
  FileText,
  CalendarDays,
  Search,
  ArrowRight,
  User,
  Phone,
  Package,
  UserPlus,
  Cake,
  Camera,
  Award,
  ChevronRight
} from "lucide-react";

export function Home() {
  return (
    <div className="flex flex-col space-y-10 pb-10 w-full">
      
      {/* 1. HEADER */}
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Главная</h1>
        <p className="text-zinc-500 dark:text-zinc-400 mt-1">Ключевая информация и жизнь компании</p>
      </div>

      {/* 2. НОВОСТИ КОМПАНИИ */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Новости компании</h2>
          <Link to="/news" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline">
            Все новости
          </Link>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          {/* Новость 1 */}
          <div className="bg-white dark:bg-[#18181b] p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between hover:border-blue-500/50 transition-colors">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="px-3 py-1 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-medium rounded-full">
                  Обновление
                </span>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">14 апреля 2026</span>
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">Внедрение новой системы документооборота</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
                С понедельника мы переходим на обновленную платформу Project Support для всех внутренних процессов. Узнайте подробности и расписание...
              </p>
            </div>
            <Link to="/news/1" className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
              Читать далее <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Новость 2 */}
          <div className="bg-white dark:bg-[#18181b] p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between hover:border-emerald-500/50 transition-colors">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-medium rounded-full">
                  Достижения
                </span>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">10 апреля 2026</span>
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">Итоги первого квартала: мы перевыполнили план!</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
                Поздравляем команду с отличными результатами. Выручка компании выросла на 15% по сравнению с прошлым годом.
              </p>
            </div>
            <Link to="/news/2" className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
              Читать далее <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. ЖИЗНЬ В КОМПАНИИ */}
      <section>
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">Жизнь в компании</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          
          {/* Карточка: Новые сотрудники */}
          <div className="bg-white dark:bg-[#18181b] p-5 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                <UserPlus className="w-4 h-4" />
              </div>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">Новые сотрудники</h3>
            </div>
            <div className="space-y-4 mb-4 flex-1">
              <div className="flex items-center gap-3">
                <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop" alt="Иван" className="w-10 h-10 rounded-full object-cover bg-zinc-100" />
                <div>
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">Иван Макаров</p>
                  <p className="text-xs text-zinc-500">Backend Разработчик</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="Анна" className="w-10 h-10 rounded-full object-cover bg-zinc-100" />
                <div>
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">Анна Лебедева</p>
                  <p className="text-xs text-zinc-500">HR Менеджер</p>
                </div>
              </div>
            </div>
            <Link to="/new-employees" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-blue-500 transition-colors flex items-center gap-1">
              Показать всех <ChevronRight className="w-3 h-3" />
            </Link>
          </div>

          {/* Карточка: Дни рождения */}
          <div className="bg-white dark:bg-[#18181b] p-5 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-pink-50 dark:bg-pink-500/10 text-pink-600 dark:text-pink-400 flex items-center justify-center">
                <Cake className="w-4 h-4" />
              </div>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">Дни рождения</h3>
            </div>
            <div className="space-y-4 mb-4 flex-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-sm font-medium text-zinc-600 dark:text-zinc-300">
                    СВ
                  </div>
                  <div>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">Сергей Волков</p>
                    <p className="text-xs text-zinc-500">Дизайн</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-pink-500">12 Апр</span>
              </div>
            </div>
            <Link to="/calendar" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-blue-500 transition-colors flex items-center gap-1">
              К календарю <ChevronRight className="w-3 h-3" />
            </Link>
          </div>

        </div>
      </section>

      {/* 4. ГАЙД ПО ПОРТАЛУ (из старого кода) */}
      <section>
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">Гайд по порталу</h2>
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-zinc-200 dark:divide-zinc-800">
            <div className="p-6">
              <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-2xl flex items-center justify-center mb-4">
                <User className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2">1. Заполните профиль</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Добавьте актуальную фотографию, контактные данные и укажите свои увлечения в настройках, чтобы коллеги могли найти вас.</p>
              <Link to="/profile" className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 mt-4 hover:underline">
                Перейти в профиль <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="p-6">
              <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-2xl flex items-center justify-center mb-4">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2">2. Управляйте документами</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Отправляйте запросы на отпуск или справки, подписывайте и отслеживайте статус своих документов прямо на портале.</p>
              <Link to="/documents" className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 mt-4 hover:underline">
                Открыть документы <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="p-6">
              <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-2xl flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2">3. Общайтесь с командой</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Используйте корпоративный чат для решения рабочих вопросов, обмена файлами и быстрого поиска нужного человека.</p>
              <Link to="/chat" className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 mt-4 hover:underline">
                Перейти в чат <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="p-6">
              <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-2xl flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2">4. FAQ</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Частозадаваемые вопросы.</p>
              <Link to="/chat" className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 mt-4 hover:underline">
                Перейти <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
}