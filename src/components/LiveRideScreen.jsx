export default function LiveRideScreen() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white h-screen w-full flex flex-col overflow-hidden relative">
      <div className="absolute inset-0 z-0 w-full h-full bg-slate-200 dark:bg-slate-800">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAklHV1Oibjd05nwYteodbopJDrfBfjX0GLJ5JVktT9fZq1Pye1K-9AnVTJOLmVov4FY6XrB_g5zO37-_5iRPjJx4TcX4_OA6GGK7GdslN6gG4acDk26AijDpEY0ia-bjRdD3HiXJyL8G6qxk8gvj0uLOneHZvCjGwJ2dToBU0oQhnrTjBJCe0guaKm9jTrtCJIe5mYpuA4lov0ggLCXmDPADlNC-INLJ7hpZ2Ants04GPD8qppHiZW5mfs_1qs550PAt5p8V6fiAE")',
          }}
        ></div>
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="w-4 h-4 bg-primary rounded-full border-4 border-white shadow-lg z-10"></div>
        </div>
        <div className="absolute top-1/2 left-1/2 translate-x-8 translate-y-12">
          <div className="bg-white dark:bg-surface-dark p-2 rounded-full shadow-md transform -rotate-45">
            <span className="material-symbols-outlined text-primary text-2xl">
              directions_car
            </span>
          </div>
        </div>
      </div>
      <div className="absolute top-0 left-0 w-full z-10 px-4 pt-12 pb-4 bg-gradient-to-b from-white/90 to-transparent dark:from-background-dark/90 pointer-events-none">
        <div className="flex items-center justify-between pointer-events-auto">
          <button className="bg-surface-light dark:bg-surface-dark/80 backdrop-blur-md shadow-sm h-12 w-12 rounded-full flex items-center justify-center text-slate-800 dark:text-white hover:bg-slate-50 transition-colors">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="bg-surface-light dark:bg-surface-dark/90 backdrop-blur-md shadow-soft px-6 py-3 rounded-full flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            <span className="text-sm font-semibold text-primary dark:text-purple-300">
              Arriving in 8 min
            </span>
          </div>
          <button className="bg-surface-light dark:bg-surface-dark/80 backdrop-blur-md shadow-sm h-12 w-12 rounded-full flex items-center justify-center text-primary dark:text-purple-300 hover:bg-slate-50 transition-colors">
            <span className="material-symbols-outlined">help</span>
          </button>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full z-20 flex flex-col justify-end pointer-events-none">
        <div className="w-full px-4 mb-4 flex justify-between items-end pointer-events-auto">
          <div className="flex flex-col gap-3">
            <button className="h-12 w-12 bg-surface-light dark:bg-surface-dark rounded-xl shadow-soft flex items-center justify-center text-slate-700 dark:text-slate-200">
              <span className="material-symbols-outlined">my_location</span>
            </button>
          </div>
          <button className="flex items-center gap-2 bg-red-500 text-white px-5 py-3 rounded-full shadow-lg hover:bg-red-600 transition-colors">
            <span className="material-symbols-outlined text-[20px]">sos</span>
            <span className="font-bold text-sm tracking-wide">SOS</span>
          </button>
        </div>
        <div className="bg-surface-light dark:bg-surface-dark rounded-t-3xl shadow-up p-6 pb-8 pointer-events-auto w-full max-w-lg mx-auto">
          <div className="w-full flex justify-center mb-4">
            <div className="w-12 h-1.5 bg-slate-200 dark:bg-slate-600 rounded-full"></div>
          </div>
          <div className="flex flex-col gap-2 mb-6">
            <div className="flex justify-between items-end mb-1">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                  On the way
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                  Dropping off at Memorial Hospital Entrance B
                </p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold text-primary dark:text-purple-300">
                  10:42
                </span>
                <span className="text-xs text-slate-400 font-medium block uppercase tracking-wider">
                  AM
                </span>
              </div>
            </div>
            <div className="h-2 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden flex">
              <div className="h-full bg-primary w-[65%] rounded-full relative">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite]"></div>
              </div>
            </div>
          </div>
          <div className="h-px w-full bg-slate-100 dark:bg-slate-700 mb-6"></div>
          <div className="flex items-start gap-4 mb-6">
            <div className="relative shrink-0">
              <div
                className="w-16 h-16 rounded-full bg-slate-200 dark:bg-slate-700 bg-cover bg-center border-2 border-white dark:border-slate-600 shadow-sm"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDHsx-Ng05D0PokGnpTgPU4y8CivE1daY0cNlDA9lON11NSbRv6F4OmsgXzYJj-Ae2KaEHDqrLLzMkwizRD3WNzl2HxZbK8AgKuECodjHiaISnts9KONM5XyduiBCAx9t6i1gJJ_mqJ06iOoNhM7c5WMM6pRzIoF1XUHYmeSzxfUOhw_ry3XD89CDGapPOj5T_G4GCzrhhsfW2WQUtm5hnNPHONdLArjh-6vSE_RYAPuLsNlb1eEw-cTyU_fH3X1Pq34NI1JVM0Zbc")',
                }}
              ></div>
              <div className="absolute -bottom-1 -right-1 bg-surface-light dark:bg-surface-dark rounded-full p-0.5 shadow-sm">
                <div className="flex items-center gap-0.5 px-1.5 py-0.5 bg-yellow-100 dark:bg-yellow-900/30 rounded-full">
                  <span className="material-symbols-outlined text-yellow-600 text-[10px] filled">
                    star
                  </span>
                  <span className="text-[10px] font-bold text-yellow-700 dark:text-yellow-500">
                    4.9
                  </span>
                </div>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white truncate">
                    Sarah J.
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">
                    Toyota Camry (White)
                  </p>
                </div>
                <div className="bg-slate-100 dark:bg-slate-700/50 px-2 py-1 rounded text-xs font-mono font-medium text-slate-600 dark:text-slate-300 tracking-wider border border-slate-200 dark:border-slate-600">
                  ABC 1234
                </div>
              </div>
              <div className="flex gap-2 mt-2">
                <span className="inline-flex items-center gap-1 text-[10px] font-medium text-primary bg-purple-50 dark:bg-purple-900/20 px-2 py-0.5 rounded-md">
                  <span className="material-symbols-outlined text-[12px]">
                    medical_services
                  </span>
                  Med Certified
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-500 bg-slate-50 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                  <span className="material-symbols-outlined text-[12px]">
                    vaccines
                  </span>
                  Vaccinated
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-2">
            <button className="flex items-center justify-center gap-2 bg-primary hover:bg-purple-800 text-white py-3.5 px-4 rounded-xl transition-all shadow-md shadow-purple-900/10 active:scale-[0.98]">
              <span className="material-symbols-outlined text-[20px]">
                call
              </span>
              <span className="font-medium text-sm">Call Driver</span>
            </button>
            <button className="flex items-center justify-center gap-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-900 dark:text-white py-3.5 px-4 rounded-xl transition-all active:scale-[0.98]">
              <span className="material-symbols-outlined text-[20px]">
                share
              </span>
              <span className="font-medium text-sm">Share Trip</span>
            </button>
          </div>
          <div className="mt-4 text-center">
            <p className="text-xs text-slate-400 dark:text-slate-500 flex items-center justify-center gap-1">
              <span className="material-symbols-outlined text-[14px]">
                shield
              </span>
              Ride monitored by 24/7 safety team
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}