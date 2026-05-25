import { useState } from "react";
import { 
  Wallet, 
  Download, 
  CreditCard, 
  Building, 
  TrendingUp, 
  ReceiptText, 
  ArrowDownRight, 
  ArrowUpRight, 
  CheckCircle2, 
  Clock,
  Landmark,
  ShieldCheck
} from "lucide-react";
import { clsx } from "clsx";

// --- MOCK ДАННЫЕ ЗАРПЛАТЫ ---
const CURRENT_MONTH = {
  month: "Май 2026",
  baseSalary: 160000,
  bonus: 25000,
  tax: 24050, // 13% от (160k + 25k)
  get netPay() { return this.baseSalary + this.bonus - this.tax; },
  payoutDate: "10 Июня 2026",
  advancePaid: 64000, // Уже выплаченный аванс
};

const PAYOUT_HISTORY = [
  { id: 1, month: "Май 2026", gross: 185000, tax: 24050, net: 160950, status: "Ожидается", date: "10 Июня 2026" },
  { id: 2, month: "Апрель 2026", gross: 160000, tax: 20800, net: 139200, status: "Выплачено", date: "08 Мая 2026" },
  { id: 3, month: "Март 2026", gross: 175000, tax: 22750, net: 152250, status: "Выплачено", date: "10 Апреля 2026" },
  { id: 4, month: "Февраль 2026", gross: 160000, tax: 20800, net: 139200, status: "Выплачено", date: "10 Марта 2026" },
  { id: 5, month: "Январь 2026", gross: 190000, tax: 24700, net: 165300, status: "Выплачено", date: "10 Февраля 2026" },
];

const TABS = [
  { id: "overview", label: "Обзор" },
  { id: "history", label: "История выплат" },
  { id: "details", label: "Реквизиты" },
];

// Хелпер для форматирования валюты
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(amount);
};

export function Salary() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="flex-1 flex flex-col space-y-6 pb-10 w-full mx-auto relative">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Зарплата</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">Информация о выплатах, расчетные листки и реквизиты</p>
        </div>
      </div>

      {/* MAIN CARD */}
      <div className="flex-1 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
        
        {/* ИДЕАЛЬНО СТРОГИЕ ТАБЫ */}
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
          
          {/* 1. ОБЗОР */}
          {activeTab === "overview" && (
            <div className="max-w-5xl space-y-6">
              
              {/* Главный виджет выплаты */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-5 dark:opacity-10 pointer-events-none">
                    <Wallet className="w-48 h-48 text-blue-500" />
                  </div>
                  
                  <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-2 relative z-10">К выплате за {CURRENT_MONTH.month}</p>
                  <div className="flex items-baseline gap-4 mb-8 relative z-10">
                    <h2 className="text-5xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
                      {formatCurrency(CURRENT_MONTH.netPay - CURRENT_MONTH.advancePaid)}
                    </h2>
                    <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1 bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-1 rounded-full">
                      <TrendingUp className="w-4 h-4" /> Включая премию
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 relative z-10 border-t border-zinc-100 dark:border-zinc-800/50 pt-6">
                    <div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">Начислено всего</p>
                      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{formatCurrency(CURRENT_MONTH.baseSalary + CURRENT_MONTH.bonus)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">НДФЛ (13%)</p>
                      <p className="text-sm font-semibold text-rose-600 dark:text-rose-400">-{formatCurrency(CURRENT_MONTH.tax)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">Выплачен аванс</p>
                      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">-{formatCurrency(CURRENT_MONTH.advancePaid)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">Дата выплаты</p>
                      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{CURRENT_MONTH.payoutDate}</p>
                    </div>
                  </div>
                </div>

                {/* Визуальная структура начислений */}
                <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col justify-center">
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50 mb-6">Структура начислений</h3>
                  
                  <div className="space-y-5">
                    <div>
                      <div className="flex justify-between items-end mb-2">
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full bg-blue-500" />
                          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Оклад</span>
                        </div>
                        <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{formatCurrency(CURRENT_MONTH.baseSalary)}</span>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-end mb-2">
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full bg-emerald-500" />
                          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Премия</span>
                        </div>
                        <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">+{formatCurrency(CURRENT_MONTH.bonus)}</span>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/50">
                      <div className="flex justify-between items-end">
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full bg-rose-500" />
                          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Удержания (НДФЛ)</span>
                        </div>
                        <span className="text-sm font-semibold text-rose-600 dark:text-rose-400">-{formatCurrency(CURRENT_MONTH.tax)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Сводный прогресс-бар */}
                  <div className="mt-8 h-3 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden flex">
                    <div className="bg-blue-500 h-full" style={{ width: `${(CURRENT_MONTH.baseSalary / (CURRENT_MONTH.baseSalary + CURRENT_MONTH.bonus)) * 100}%` }} title="Оклад" />
                    <div className="bg-emerald-500 h-full" style={{ width: `${(CURRENT_MONTH.bonus / (CURRENT_MONTH.baseSalary + CURRENT_MONTH.bonus)) * 100}%` }} title="Премия" />
                  </div>
                </div>
              </div>

              {/* Последний расчетный листок (Быстрый доступ) */}
              <div className="bg-blue-50 dark:bg-blue-500/5 border border-blue-100 dark:border-blue-500/10 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center shrink-0">
                    <ReceiptText className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-300">Расчетный лист готов</h3>
                    <p className="text-xs text-blue-800/70 dark:text-blue-400/70 mt-0.5">Детализация за Апрель 2026 доступна для скачивания</p>
                  </div>
                </div>
                <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-zinc-700 rounded-xl text-sm font-medium hover:bg-blue-50 dark:hover:bg-zinc-700 transition-colors shadow-sm shrink-0 cursor-pointer">
                  <Download className="w-4 h-4" /> Скачать PDF
                </button>
              </div>

            </div>
          )}

          {/* 2. ИСТОРИЯ ВЫПЛАТ */}
          {activeTab === "history" && (
            <div className="max-w-4xl">
              <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-sm overflow-hidden">
                <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-800/30 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                  <div className="col-span-3">Период</div>
                  <div className="col-span-2 text-right">Начислено</div>
                  <div className="col-span-2 text-right">Удержано</div>
                  <div className="col-span-2 text-right">К выплате</div>
                  <div className="col-span-2 text-center">Статус</div>
                  <div className="col-span-1 text-right">Док.</div>
                </div>
                
                <div className="divide-y divide-zinc-100 dark:divide-zinc-800/50">
                  {PAYOUT_HISTORY.map((item) => (
                    <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-5 items-center hover:bg-zinc-50 dark:hover:bg-zinc-800/20 transition-colors">
                      {/* Период */}
                      <div className="col-span-1 md:col-span-3">
                        <p className="font-semibold text-zinc-900 dark:text-zinc-50">{item.month}</p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Выплата: {item.date}</p>
                      </div>
                      
                      {/* Метрики (Мобильный вид + Десктоп) */}
                      <div className="col-span-1 md:col-span-6 grid grid-cols-3 gap-2 md:gap-4 text-sm">
                        <div className="md:text-right">
                          <span className="md:hidden text-xs text-zinc-500 block mb-1">Начислено</span>
                          <span className="font-medium text-zinc-900 dark:text-zinc-50 flex items-center md:justify-end gap-1">
                            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500 hidden md:block" />
                            {formatCurrency(item.gross)}
                          </span>
                        </div>
                        <div className="md:text-right">
                          <span className="md:hidden text-xs text-zinc-500 block mb-1">Удержано</span>
                          <span className="font-medium text-rose-600 dark:text-rose-400 flex items-center md:justify-end gap-1">
                            <ArrowDownRight className="w-3.5 h-3.5 text-rose-500 hidden md:block" />
                            -{formatCurrency(item.tax)}
                          </span>
                        </div>
                        <div className="md:text-right">
                          <span className="md:hidden text-xs text-zinc-500 block mb-1">К выплате</span>
                          <span className="font-bold text-zinc-900 dark:text-zinc-50">{formatCurrency(item.net)}</span>
                        </div>
                      </div>

                      {/* Статус */}
                      <div className="col-span-1 md:col-span-2 flex md:justify-center">
                        {item.status === "Выплачено" ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Выплачено
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20">
                            <Clock className="w-3.5 h-3.5" /> Ожидается
                          </span>
                        )}
                      </div>

                      {/* Кнопка скачивания */}
                      <div className="col-span-1 flex md:justify-end">
                        <button 
                          className="p-2 text-zinc-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-lg transition-colors cursor-pointer w-full md:w-auto flex items-center justify-center border border-zinc-200 dark:border-zinc-700 md:border-transparent"
                          title="Скачать расчетный лист"
                        >
                          <Download className="w-4 h-4 mr-2 md:mr-0" />
                          <span className="md:hidden text-sm">Скачать листок</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 3. РЕКВИЗИТЫ И ЗАРПЛАТНЫЙ ПРОЕКТ */}
          {activeTab === "details" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
              
              {/* Карточка Банка */}
              <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 text-white rounded-3xl p-6 md:p-8 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
                
                <div className="flex justify-between items-start mb-12 relative z-10">
                  <div className="flex items-center gap-2">
                    <Landmark className="w-6 h-6 text-zinc-300" />
                    <span className="font-semibold tracking-wider text-zinc-300">Т-БАНК</span>
                  </div>
                  <CreditCard className="w-8 h-8 text-zinc-400 opacity-50" />
                </div>

                <div className="space-y-1 mb-8 relative z-10">
                  <p className="text-xs text-zinc-400 uppercase tracking-widest">Зарплатный счет</p>
                  <p className="text-xl sm:text-2xl font-mono tracking-[0.2em]">•••• •••• •••• 4218</p>
                </div>

                <div className="flex justify-between items-end relative z-10">
                  <div>
                    <p className="text-xs text-zinc-400 uppercase tracking-widest mb-1">Получатель</p>
                    <p className="text-sm font-medium tracking-wide">ALEXEY SMIRNOV</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-red-500/80 mix-blend-screen" />
                    <div className="w-8 h-8 rounded-full bg-yellow-500/80 mix-blend-screen -ml-5" />
                  </div>
                </div>
              </div>

              {/* Реквизиты компании */}
              <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 md:p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-6 pb-6 border-b border-zinc-100 dark:border-zinc-800">
                  <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-xl flex items-center justify-center">
                    <Building className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">ООО «Проджект Саппорт»</h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Работодатель</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-500">ИНН Работодателя</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-50">7701234567</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-500">БИК Банка</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-50">044525974</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-500">Тип зачисления</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-50 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-500" /> Зарплатный проект
                    </span>
                  </div>
                </div>

                <div className="mt-8">
                  <button className="w-full py-2.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-xl transition-colors border border-blue-200 dark:border-blue-500/20 cursor-pointer">
                    Изменить реквизиты
                  </button>
                  <p className="text-xs text-center text-zinc-400 mt-3">Запрос на смену реквизитов обрабатывается бухгалтерией до 3-х рабочих дней.</p>
                </div>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}