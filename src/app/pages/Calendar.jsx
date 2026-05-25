import { Link } from "react-router";
import { ChevronLeft, Cake } from "lucide-react";

export function Calendar() {
  return (
    <div className="flex flex-col space-y-8 pb-10 w-full">
      <div>
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-50 mb-4 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Назад на главную
        </Link>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-pink-50 dark:bg-pink-500/10 text-pink-600 dark:text-pink-400 flex items-center justify-center">
            <Cake className="w-5 h-5" />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Дни рождения</h1>
        </div>
      </div>

      <div className="bg-white dark:bg-[#18181b] p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800">
        <h2 className="text-lg font-medium text-zinc-900 dark:text-zinc-50 mb-6">Ближайшие праздники</h2>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-sm font-medium text-zinc-600 dark:text-zinc-300">
                СВ
              </div>
              <div>
                <p className="text-base font-medium text-zinc-900 dark:text-zinc-50">Сергей Волков</p>
                <p className="text-sm text-zinc-500">Дизайн</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-sm font-semibold text-pink-500 bg-pink-50 dark:bg-pink-500/10 px-3 py-1 rounded-full">Сегодня, 12 Апр</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}