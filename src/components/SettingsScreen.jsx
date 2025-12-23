export default function SettingsScreen() {
  return (
    <div className="mx-auto max-w-md w-full min-h-screen flex flex-col relative pb-10">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md transition-all duration-200 px-4 pt-12 pb-2">
        <div className="flex items-center justify-between">
          <button className="flex size-10 items-center justify-center rounded-full text-primary dark:text-purple-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-[28px]">
              arrow_back
            </span>
          </button>
          <h1
            className="text-lg font-bold text-slate-900 dark:text-white opacity-0 transition-opacity duration-300 pointer-events-none"
            id="scroll-title"
          >
            Profile
          </h1>
          <button className="flex h-10 items-center justify-center px-2 text-base font-semibold text-primary dark:text-purple-300 hover:opacity-80 transition-opacity">
            Edit
          </button>
        </div>
        <div className="px-2 mt-4 mb-2">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Settings &amp; Profile
          </h2>
        </div>
      </header>
      <main className="flex-1 px-4 flex flex-col gap-6 pt-2">
        <div className="flex flex-col items-center p-6 bg-surface-light dark:bg-surface-dark rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800/50">
          <div className="relative mb-4 group cursor-pointer">
            <div
              className="size-28 rounded-full bg-cover bg-center border-4 border-white dark:border-surface-dark shadow-md"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBHdTtCZnGEtdXn5Jsd1e9DdKxu8k3sczRQnMZYoQNEdbVRPY_jLa4Qwz3-8_u_QrfpGmnDRg0aVzCwBxdpcz5xGVk3CSmHWUxGBRL1pTrJkGc07gV6KFbh5MmPHVxKZ63ZQBZkrr1HuoeX7uc88ICuSvizX_Z0G7_44h8VSI9nQ_fP8KGZtmzfG9WK4DgSnBZKPs-IChAwM6hAXxnARP86HsE14_n23vVZm9ZkNKQneH5KyjkdviQjTEv2gNicYMDHTL2cTVkhGN0')",
              }}
            ></div>
            <div className="absolute bottom-0 right-0 bg-green-500 border-[3px] border-white dark:border-surface-dark rounded-full p-1">
              <span className="material-symbols-outlined text-white text-[14px] font-bold block">
                check
              </span>
            </div>
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
            Clara Barton
          </h3>
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-primary text-[18px]">
              verified
            </span>
            <span className="text-sm font-medium text-primary dark:text-purple-300">
              Verified Passenger
            </span>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
            +1 (555) 123-4567
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h4 className="px-2 text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Safety &amp; Well-being
          </h4>
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800/50">
            <button className="w-full flex items-center gap-4 p-4 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group text-left">
              <div className="flex size-10 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300 shrink-0">
                <span className="material-symbols-outlined text-[22px]">
                  health_and_safety
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-base font-semibold text-slate-900 dark:text-white truncate">
                  My Care Circle
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                  Emergency contacts &amp; alerts
                </p>
              </div>
              <span className="material-symbols-outlined text-slate-400 dark:text-slate-600 text-[24px]">
                chevron_right
              </span>
            </button>
            <div className="h-px bg-slate-100 dark:bg-slate-800 mx-16"></div>
            <button className="w-full flex items-center gap-4 p-4 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group text-left">
              <div className="flex size-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 shrink-0">
                <span className="material-symbols-outlined text-[22px]">
                  accessibility_new
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-base font-semibold text-slate-900 dark:text-white truncate">
                  Medical &amp; Mobility Needs
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                  Wheelchair, assistance type
                </p>
              </div>
              <span className="material-symbols-outlined text-slate-400 dark:text-slate-600 text-[24px]">
                chevron_right
              </span>
            </button>
            <div className="bg-blue-50/50 dark:bg-blue-900/10 px-4 py-3 flex gap-3 items-start">
              <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-[18px] mt-0.5 shrink-0">
                info
              </span>
              <p className="text-xs text-blue-800 dark:text-blue-200 leading-relaxed">
                Health information is encrypted and only shared with drivers
                during active rides.
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <h4 className="px-2 text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Travel Preferences
          </h4>
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800/50">
            <button className="w-full flex items-center gap-4 p-4 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group text-left">
              <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary dark:text-purple-300 shrink-0">
                <span className="material-symbols-outlined text-[22px]">
                  bookmark
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-base font-semibold text-slate-900 dark:text-white truncate">
                  Saved Places
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                  Home, Clinic, Daughter's House
                </p>
              </div>
              <span className="material-symbols-outlined text-slate-400 dark:text-slate-600 text-[24px]">
                chevron_right
              </span>
            </button>
            <div className="h-px bg-slate-100 dark:bg-slate-800 mx-16"></div>
            <button className="w-full flex items-center gap-4 p-4 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group text-left">
              <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary dark:text-purple-300 shrink-0">
                <span className="material-symbols-outlined text-[22px]">
                  local_taxi
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-base font-semibold text-slate-900 dark:text-white truncate">
                  Ride Preferences
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                  Female driver, Quiet ride
                </p>
              </div>
              <span className="material-symbols-outlined text-slate-400 dark:text-slate-600 text-[24px]">
                chevron_right
              </span>
            </button>
            <div className="h-px bg-slate-100 dark:bg-slate-800 mx-16"></div>
            <button className="w-full flex items-center gap-4 p-4 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group text-left">
              <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary dark:text-purple-300 shrink-0">
                <span className="material-symbols-outlined text-[22px]">
                  credit_card
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-base font-semibold text-slate-900 dark:text-white truncate">
                  Payment Methods
                </p>
              </div>
              <span className="material-symbols-outlined text-slate-400 dark:text-slate-600 text-[24px]">
                chevron_right
              </span>
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <h4 className="px-2 text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            App Settings
          </h4>
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800/50">
            <div className="w-full flex items-center gap-4 p-4">
              <div className="flex size-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                <span className="material-symbols-outlined text-[22px]">
                  notifications
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-base font-semibold text-slate-900 dark:text-white truncate">
                  Notifications
                </p>
              </div>
              <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                <input
                  defaultChecked
                  className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer border-slate-300 checked:border-primary focus:outline-none focus:ring-0 transition-all duration-200 left-0"
                  id="toggle"
                  name="toggle"
                  type="checkbox"
                />
                <label
                  className="toggle-label block overflow-hidden h-6 rounded-full bg-slate-300 cursor-pointer checked:bg-primary transition-colors duration-200"
                  htmlFor="toggle"
                ></label>
              </div>
            </div>
            <div className="h-px bg-slate-100 dark:bg-slate-800 mx-16"></div>
            <button className="w-full flex items-center gap-4 p-4 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group text-left">
              <div className="flex size-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                <span className="material-symbols-outlined text-[22px]">
                  lock
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-base font-semibold text-slate-900 dark:text-white truncate">
                  Privacy &amp; Data
                </p>
              </div>
              <span className="material-symbols-outlined text-slate-400 dark:text-slate-600 text-[24px]">
                chevron_right
              </span>
            </button>
          </div>
        </div>
        <div className="pt-4 pb-8 flex flex-col items-center gap-4">
          <button className="w-full bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 font-semibold py-4 rounded-xl border border-red-100 dark:border-red-900/20 active:scale-[0.98] transition-all">
            Log Out
          </button>
          <p className="text-xs text-slate-400 dark:text-slate-600">
            Version 2.4.1 (Build 890)
          </p>
        </div>
      </main>
      <nav className="fixed bottom-0 w-full max-w-md bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 pb-safe pt-2 px-6 flex justify-between items-center z-50">
        <button className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary dark:hover:text-primary-light transition-colors p-2">
          <span className="material-symbols-outlined text-[24px]">home</span>
          <span className="text-[10px] font-medium">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary dark:hover:text-primary-light transition-colors p-2">
          <span className="material-symbols-outlined text-[24px]">
            history
          </span>
          <span className="text-[10px] font-medium">Trips</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-primary dark:text-purple-300 p-2">
          <span className="material-symbols-outlined text-[24px] fill-current">
            person
          </span>
          <span className="text-[10px] font-bold">Profile</span>
        </button>
      </nav>
      <div className="h-24"></div>
    </div>
  );
}