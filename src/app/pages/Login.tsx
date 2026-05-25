import { useState } from "react";
import { useNavigate } from "react-router";
import { Lock, Mail, ShieldAlert, User as UserIcon } from "lucide-react";
// import PsLogo from "../../imports/PsLogoДляЭкспортаВСвг";

import psLogo from "../../imports/PSlogotype.svg";

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (role: "admin" | "employee") => {
    // В реальном приложении здесь был бы запрос к API и сохранение токена
    console.log(`Вход как ${role}`);
    navigate("/");
  };

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-4 transition-colors duration-300">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl overflow-hidden">
        <div className="p-8 text-center border-b border-zinc-100 dark:border-zinc-800/50 flex flex-col items-center">
          <div className="w-16 h-16 mb-4">
            {/* <PsLogo /> */}
            <img src={psLogo} alt="Project Support" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Project Support</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-2 text-sm">Вход в корпоративную систему</p>
        </div>

        <div className="p-8 space-y-6">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-zinc-900 dark:text-zinc-50"
                  placeholder="name@project-support.ru"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Пароль</label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-zinc-900 dark:text-zinc-50"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <div className="pt-2 space-y-3">
            <button 
              onClick={() => handleLogin("employee")}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 dark:bg-blue-500 rounded-xl text-sm font-medium text-white hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors shadow-sm shadow-blue-500/20 cursor-pointer"
            >
              <UserIcon className="w-4 h-4" />
              Войти
            </button>
            
            {/* <button 
              onClick={() => handleLogin("admin")}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-sm font-medium text-zinc-900 dark:text-zinc-50 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
            >
              <ShieldAlert className="w-4 h-4" />
              Войти как Администратор
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
}
