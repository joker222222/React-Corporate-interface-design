import { useState } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Briefcase, 
  Heart,
  Camera,
  Map,
  Settings as SettingsIcon,
  Sun,
  Moon,
  Plus,
  X
} from "lucide-react";
import { clsx } from "clsx";
import { useTheme } from "next-themes";

const TABS = [
  { id: "data", label: "Мои данные" },
  { id: "settings", label: "Настройки" }
];

export function Profile() {
  const { theme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState("data");
  
  const [hobbies, setHobbies] = useState(["Сноуборд", "Велоспорт", "Чтение", "UX/UI Дизайн", "Фотография"]);
  const [newHobby, setNewHobby] = useState("");

  const handleAddHobby = (e: React.FormEvent) => {
    e.preventDefault();
    if (newHobby.trim() && !hobbies.includes(newHobby.trim())) {
      setHobbies([...hobbies, newHobby.trim()]);
      setNewHobby("");
    }
  };

  const handleRemoveHobby = (hobbyToRemove: string) => {
    setHobbies(hobbies.filter(h => h !== hobbyToRemove));
  };

return (
    <div className="flex-1 flex flex-col space-y-6 pb-10 w-full mx-auto relative">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Профиль</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">Личные данные и настройки аккаунта</p>
        </div>
      </div>

      {/* MAIN CARD */}
      <div className="flex-1 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        
        {/* Profile Header Block */}
        <div className="rounded-t-3xl">        
          <div className="p-6 sm:px-10 pb-4">
            <div className="flex flex-col md:flex-row items-center md:items-end gap-5">
              {/* Avatar */}
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1554765345-6ad6a5417cde?w=400&h=400&fit=crop" 
                  alt="Алексей Смирнов" 
                  className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover border-4 border-white dark:border-zinc-900 shadow-sm bg-zinc-100"
                />
                <button className="absolute bottom-1 right-1 p-2 bg-white dark:bg-zinc-800 rounded-full shadow-md border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors text-zinc-600 dark:text-zinc-400 cursor-pointer">
                  <Camera className="w-4 h-4" />
                </button>
              </div>
              
              {/* Main Info */}
              <div className="flex-1 text-center md:text-left pb-1 md:pb-2">
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Алексей Смирнов</h1>
                <p className="text-zinc-500 dark:text-zinc-400 mt-1 font-medium text-base md:text-lg">Администратор</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs - Строгий стиль с подчеркиванием */}
        <div className="border-b border-zinc-200 dark:border-zinc-800 px-6 sm:px-10 overflow-x-auto scrollbar-hide">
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

        {/* Tab Content */}
        <div className="px-6 sm:px-10 py-6 bg-zinc-50/30 dark:bg-zinc-900/30 min-h-[400px] rounded-b-3xl">
          {activeTab === "data" && (
            <div className="w-full grid grid-cols-1 xl:grid-cols-2 gap-6 md:gap-8">
              {/* Contact Information */}
              <section className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-6">Контактная информация</h2>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                    <div className="mt-0.5 w-10 h-10 flex items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">Внутренний телефон</p>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">1234</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="mt-0.5 w-10 h-10 flex items-center justify-center rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">Рабочий телефон</p>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">+7 (999) 123-45-67</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="mt-0.5 w-10 h-10 flex items-center justify-center rounded-xl bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">Email</p>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">a.smirnov@project-support.ru</p>
                    </div>
                  </li>
                </ul>
              </section>

              {/* Work & Personal Details */}
              <section className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-6">Основная информация</h2>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                    <div className="mt-0.5 w-10 h-10 flex items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">Адрес офиса</p>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">г. Москва, ул. Тверская, 15</p>
                      <div className="flex items-center gap-1.5 mt-1 text-xs text-blue-600 dark:text-blue-400">
                        <Map className="w-3.5 h-3.5" />
                        <span>Этаж 4, Кабинет 412 (Open Space)</span>
                      </div>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="mt-0.5 w-10 h-10 flex items-center justify-center rounded-xl bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 shrink-0">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">Дата приема на работу</p>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">12 Сентября 2023</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="mt-0.5 w-10 h-10 flex items-center justify-center rounded-xl bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400 shrink-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">Дата рождения</p>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">14 Февраля 1990</p>
                    </div>
                  </li>
                </ul>
              </section>
            </div>
          )}

          {/* Настройки */}
          {activeTab === "settings" && (
            <div className="w-full grid grid-cols-1 xl:grid-cols-2 gap-6">
              
              <section className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm h-fit">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-6 flex items-center gap-2">
                  Сменить пароль учетной записи
                </h2>
                <div>
                  <input 
                    type="password" 
                    placeholder="Текущий пароль" 
                    className="w-full mb-4 px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors bg-white dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-50"
                  />
                  <input 
                    type="password" 
                    placeholder="Новый пароль" 
                    className="w-full mb-4 px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors bg-white dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-50"
                  />
                  <input 
                    type="password" 
                    placeholder="Подтвердите новый пароль" 
                    className="w-full mb-6 px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors bg-white dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-50"
                  />
                  <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium">
                    Сохранить изменения
                  </button>
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}