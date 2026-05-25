import { Link } from "react-router";
import { ChevronLeft, UserPlus } from "lucide-react";

export function NewEmployees() {
  // Моковые данные именно новых сотрудников
  const newTeam = [
    { 
      id: 1, 
      name: "Иван Макаров", 
      role: "Backend Разработчик", 
      date: "В команде с 12 апреля",
      img: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop" 
    },
    { 
      id: 2, 
      name: "Анна Лебедева", 
      role: "HR Менеджер", 
      date: "В команде с 10 апреля",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" 
    },
  ];

  return (
    <div className="flex flex-col space-y-8 pb-10 w-full">
      <div>
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-50 mb-4 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Назад на главную
        </Link>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <UserPlus className="w-5 h-5" />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Новые сотрудники</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {newTeam.map((person) => (
          <div key={person.id} className="bg-white dark:bg-[#18181b] p-5 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex items-center gap-4 hover:border-indigo-500/50 transition-colors">
            <img src={person.img} alt={person.name} className="w-12 h-12 rounded-full object-cover bg-zinc-100" />
            <div>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">{person.name}</p>
              <p className="text-xs text-zinc-500">{person.role}</p>
              <p className="text-xs font-medium text-indigo-500 mt-1">{person.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}