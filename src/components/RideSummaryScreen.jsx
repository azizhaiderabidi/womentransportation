export default function RideSummaryScreen() {
  return (
    <div className="relative flex h-full min-h-screen w-full max-w-md flex-col overflow-x-hidden bg-background-light dark:bg-background-dark pb-24 shadow-xl">
      <header className="sticky top-0 z-10 flex items-center bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm p-4 justify-between border-b border-gray-100 dark:border-gray-800">
        <div className="text-primary dark:text-purple-400 flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 dark:bg-primary/20">
          <span className="material-symbols-outlined text-2xl">
            check_circle
          </span>
        </div>
        <h2 className="text-text-main dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Ride Summary
        </h2>
        <button className="flex w-12 items-center justify-end text-primary dark:text-purple-300 font-bold text-base hover:opacity-80 transition-opacity">
          Done
        </button>
      </header>
      <main className="flex-1 flex flex-col px-4 pt-2">
        <div className="text-center py-6">
          <h1 className="text-text-main dark:text-white text-[28px] font-bold leading-tight tracking-tight mb-2">
            You arrived safely!
          </h1>
          <p className="text-text-sub dark:text-gray-400 text-lg">
            Hope you have a restful day.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm mb-6 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-4">
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-16 w-16 shadow-inner"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCF0EUW92Mb0DrzePMrfRWIkaiU9zsyam9hk7cScyfR7QXoj0hsdhkIS39v2I24f2-6bvchBl0dtYeUG3yPmL7nauNpfv8Wp47YgHoRhIn6UnPkZn4gJtHQwcz57PtR7FZajr2UA6oz--NVNmCJl8u079zHGALJ8Z8Koez7TWDrX-yarQ8nbf_Af5J0KN8SLmtTin0X9G-etYykNzDiX8TqYG3QjwRdv6MPoMsHjXe7HcoPFSWNG3ruELG9TKCFErJZjiGMsDLS_Xo")',
              }}
            ></div>
            <div className="flex flex-col justify-center flex-1">
              <div className="flex justify-between items-start">
                <h3 className="text-text-main dark:text-white text-xl font-bold leading-tight">
                  Maria S.
                </h3>
                <div className="flex items-center bg-yellow-50 dark:bg-yellow-900/30 px-2 py-0.5 rounded-full border border-yellow-100 dark:border-yellow-800">
                  <span className="material-symbols-outlined text-yellow-500 text-sm mr-1">
                    star
                  </span>
                  <span className="text-yellow-700 dark:text-yellow-400 text-sm font-bold">
                    4.9
                  </span>
                </div>
              </div>
              <p className="text-text-sub dark:text-gray-400 text-base mt-1">
                Toyota Camry • Silver
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm mb-6 border border-gray-100 dark:border-gray-700">
          <h3 className="text-text-main dark:text-white font-bold text-lg mb-4">
            Trip Details
          </h3>
          <div className="grid grid-cols-[32px_1fr] gap-x-3">
            <div className="flex flex-col items-center">
              <div className="h-3 w-3 rounded-full border-[3px] border-primary bg-white dark:bg-gray-800 z-10"></div>
              <div className="w-[2px] bg-gray-200 dark:bg-gray-600 h-full -mt-1 -mb-1"></div>
            </div>
            <div className="pb-6">
              <p className="text-text-sub dark:text-gray-400 text-sm font-medium">
                10:00 AM
              </p>
              <p className="text-text-main dark:text-white text-base font-semibold">
                123 Maple Ave (Home)
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="h-3 w-3 rounded-full bg-primary z-10"></div>
            </div>
            <div>
              <p className="text-text-sub dark:text-gray-400 text-sm font-medium">
                10:25 AM
              </p>
              <p className="text-text-main dark:text-white text-base font-semibold">
                City General Hospital (Entrance B)
              </p>
            </div>
          </div>
          <div className="mt-6 pt-5 border-t border-gray-100 dark:border-gray-700 text-center">
            <p className="text-text-sub dark:text-gray-400 text-sm font-medium mb-3">
              How was your ride?
            </p>
            <div className="flex justify-center gap-3">
              <button className="p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-full transition-colors text-yellow-400">
                <span className="material-symbols-outlined text-3xl filled">
                  star
                </span>
              </button>
              <button className="p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-full transition-colors text-yellow-400">
                <span className="material-symbols-outlined text-3xl filled">
                  star
                </span>
              </button>
              <button className="p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-full transition-colors text-yellow-400">
                <span className="material-symbols-outlined text-3xl filled">
                  star
                </span>
              </button>
              <button className="p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-full transition-colors text-yellow-400">
                <span className="material-symbols-outlined text-3xl filled">
                  star
                </span>
              </button>
              <button className="p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-full transition-colors text-gray-300 dark:text-gray-600">
                <span className="material-symbols-outlined text-3xl">star</span>
              </button>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm mb-6 border border-gray-100 dark:border-gray-700">
          <div className="space-y-3 mb-4">
            <div className="flex justify-between items-center text-text-sub dark:text-gray-400 text-base">
              <span>Ride Fare</span>
              <span>$15.00</span>
            </div>
            <div className="flex justify-between items-center text-text-sub dark:text-gray-400 text-base">
              <span>Service Fee</span>
              <span>$2.00</span>
            </div>
            <div className="h-px bg-gray-100 dark:bg-gray-700 my-2"></div>
            <div className="flex justify-between items-center text-lg">
              <span className="font-bold text-text-main dark:text-white">
                Total
              </span>
              <span className="font-bold text-primary dark:text-purple-400 text-xl">
                $17.00
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg border border-gray-100 dark:border-gray-600">
            <div className="bg-white dark:bg-gray-600 p-1 rounded w-10 flex justify-center shadow-sm">
              <span className="material-symbols-outlined text-gray-600 dark:text-gray-300">
                credit_card
              </span>
            </div>
            <p className="text-sm text-text-sub dark:text-gray-300 flex-1">
              Paid via Visa ending in 1234
            </p>
            <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-xl">
              check_circle
            </span>
          </div>
          <button className="w-full mt-4 flex items-center justify-center gap-2 py-3 rounded-lg border border-primary text-primary dark:text-purple-300 dark:border-purple-400 font-semibold hover:bg-primary/5 dark:hover:bg-purple-900/20 transition-colors">
            <span className="material-symbols-outlined text-xl">download</span>
            Download Receipt
          </button>
        </div>
        <div className="h-8"></div>
      </main>
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-t border-gray-200 dark:border-gray-800 flex justify-center">
        <div className="w-full max-w-md">
          <button className="w-full bg-primary text-white font-bold text-lg py-4 rounded-xl shadow-lg shadow-primary/30 flex items-center justify-center gap-2 hover:bg-primary/90 active:scale-[0.98] transition-all">
            <span className="material-symbols-outlined">calendar_month</span>
            Schedule Next Ride
          </button>
        </div>
      </div>
    </div>
  );
}