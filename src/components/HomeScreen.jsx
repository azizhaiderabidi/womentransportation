export default function HomeScreen() {
  return (
    <div className="bg-background-light dark:bg-background-dark transition-colors duration-200 font-display text-text-main-light dark:text-text-main-dark pb-24">
      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm px-6 pt-6 pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative group cursor-pointer">
              <div
                className="size-12 rounded-full bg-cover bg-center ring-2 ring-primary/20 dark:ring-primary/40"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBDY9uouQBpsUacb3VXkz8YV8vzGuNbnnD6YBwc6b718fOk0NjzBaqXsDnNdImwWPwGYut5T0tejHCjWDoPK1ft95QvfsPNasvQpfkdNRxJ4hAvnIj343ufGMS-GR3D3HS6E1D9qQl-_Avl3EqAXlYNcAklCwOHoKtpY7O10LKYDepi8QeMZ6mwlBf9t_5tNLdmfRCynQuQhwskhh2tdZV85uZFh6AjwPiaO7Elrb6szIgyVwpsQjOI5mbpi5MOmIqCrdlNhWZG67U")',
                }}
              ></div>
              <div className="absolute bottom-0 right-0 size-3 bg-green-500 rounded-full border-2 border-white dark:border-[#19131f]"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-text-sec-light dark:text-text-sec-dark">
                Good morning,
              </span>
              <h2 className="text-xl font-bold leading-none text-primary dark:text-white">
                Clara
              </h2>
            </div>
          </div>
          <button className="flex items-center justify-center size-10 rounded-full bg-white dark:bg-surface-dark shadow-sm text-primary dark:text-white hover:bg-primary/5 transition-colors relative">
            <span className="material-symbols-outlined text-[24px]">
              notifications
            </span>
            <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full"></span>
          </button>
        </div>
      </header>
      <main className="flex flex-col gap-6 px-6 mt-4">
        <section className="relative overflow-hidden rounded-2xl bg-surface-light dark:bg-surface-dark shadow-soft p-5">
          <h1 className="text-2xl font-bold mb-6 text-primary dark:text-white">
            Where do you need care today?
          </h1>
          <div className="flex flex-col gap-4">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                <span className="material-symbols-outlined text-primary/60 dark:text-primary/80">
                  location_on
                </span>
              </div>
              <input
                className="block w-full pl-12 pr-4 py-4 rounded-xl bg-background-light dark:bg-[#3d314a] border-none text-text-main-light dark:text-white placeholder-text-sec-light dark:placeholder-text-sec-dark focus:ring-2 focus:ring-primary/50 text-base font-medium shadow-inner-glow transition-all"
                placeholder="Enter destination..."
                type="text"
              />
            </div>
            <button className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl text-lg shadow-lg shadow-primary/30 flex items-center justify-center gap-2 transition-transform active:scale-[0.98]">
              <span>Book a Ride</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </section>
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-text-main-light dark:text-white">
              Services
            </h3>
            <a
              className="text-sm font-medium text-primary hover:text-primary/80"
              href="#"
            >
              View all
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button className="flex flex-col items-center justify-center gap-3 p-4 rounded-xl bg-surface-light dark:bg-surface-dark shadow-sm hover:shadow-soft active:scale-[0.98] transition-all border border-transparent hover:border-primary/20 h-36">
              <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[32px]">
                  assist_walker
                </span>
              </div>
              <span className="text-sm font-bold text-center leading-tight">
                Senior
                <br />
                Transport
              </span>
            </button>
            <button className="flex flex-col items-center justify-center gap-3 p-4 rounded-xl bg-surface-light dark:bg-surface-dark shadow-sm hover:shadow-soft active:scale-[0.98] transition-all border border-transparent hover:border-primary/20 h-36">
              <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[32px]">
                  stethoscope
                </span>
              </div>
              <span className="text-sm font-bold text-center leading-tight">
                Medical
                <br />
                Staff
              </span>
            </button>
            <button className="flex flex-col items-center justify-center gap-3 p-4 rounded-xl bg-surface-light dark:bg-surface-dark shadow-sm hover:shadow-soft active:scale-[0.98] transition-all border border-transparent hover:border-primary/20 h-36">
              <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[32px]">
                  pill
                </span>
              </div>
              <span className="text-sm font-bold text-center leading-tight">
                Pharmacy
                <br />
                Pickup
              </span>
            </button>
            <button className="flex flex-col items-center justify-center gap-3 p-4 rounded-xl bg-surface-light dark:bg-surface-dark shadow-sm hover:shadow-soft active:scale-[0.98] transition-all border border-transparent hover:border-primary/20 h-36">
              <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[32px]">
                  monitor_heart
                </span>
              </div>
              <span className="text-sm font-bold text-center leading-tight">
                Convalescence
                <br />
                Support
              </span>
            </button>
          </div>
        </section>
        <section>
          <h3 className="text-lg font-bold text-text-main-light dark:text-white mb-4">
            Live Map
          </h3>
          <div className="relative w-full h-40 rounded-2xl overflow-hidden shadow-soft group">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-80 dark:opacity-60 transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAklHV1Oibjd05nwYteodbopJDrfBfjX0GLJ5JVktT9fZq1Pye1K-9AnVTJOLmVov4FY6XrB_g5zO37-_5iRPjJx4TcX4_OA6GGK7GdslN6gG4acDk26AijDpEY0ia-bjRdD3HiXJyL8G6qxk8gvj0uLOneHZvCjGwJ2dToBU0oQhnrTjBJCe0guaKm9jTrtCJIe5mYpuA4lov0ggLCXmDPADlNC-INLJ7hpZ2Ants04GPD8qppHiZW5mfs_1qs550PAt5p8V6fiAE")',
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent pointer-events-none"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="size-16 rounded-full bg-primary/20 animate-ping absolute top-0 left-0"></div>
                <div className="size-16 rounded-full bg-primary/10 absolute top-0 left-0"></div>
                <div className="size-8 rounded-full bg-white dark:bg-surface-dark shadow-lg flex items-center justify-center absolute top-4 left-4 z-10">
                  <span className="material-symbols-outlined text-primary text-sm">
                    navigation
                  </span>
                </div>
              </div>
            </div>
            <div className="absolute bottom-3 left-3 bg-white/90 dark:bg-surface-dark/90 backdrop-blur px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm text-primary dark:text-white">
              You are here
            </div>
          </div>
        </section>
        <section>
          <h3 className="text-lg font-bold text-text-main-light dark:text-white mb-4">
            Upcoming Rides
          </h3>
          <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-4 shadow-soft">
            <div className="flex items-start justify-between mb-4 border-b border-gray-100 dark:border-gray-700 pb-4">
              <div className="flex gap-4">
                <div className="flex flex-col items-center justify-center bg-primary/10 rounded-xl w-14 h-14 text-primary shrink-0">
                  <span className="text-xs font-bold uppercase">Today</span>
                  <span className="text-lg font-black">14</span>
                </div>
                <div>
                  <h4 className="font-bold text-text-main-light dark:text-white">
                    Dr. Smith's Clinic
                  </h4>
                  <div className="flex items-center gap-1 text-text-sec-light dark:text-text-sec-dark text-sm mt-1">
                    <span className="material-symbols-outlined text-[16px]">
                      schedule
                    </span>
                    <span>2:30 PM</span>
                    <span className="mx-1">•</span>
                    <span>Return Trip</span>
                  </div>
                </div>
              </div>
              <span className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 text-xs font-bold px-2 py-1 rounded-md">
                Confirmed
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="size-10 rounded-full bg-cover bg-center"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBnqgAONljnX1S5DLm1r97GEHUik5wjHvSSH15AKPfjSlYYpxNqwSqES4tvhI8wF0dcychGIDWKzgKgSWeHy7ltGftyMmH1B0ROx4iToy0w8x9J-ZASyf2wCIAgOSXafg_AVqFaQUNwPboTq0LwPg_t6OD3EanVfPayAzyc0fGG8CretsodMDdLyIYypbAE8YOH8PV8y0jxA9Yw7WZfgIPMmNGiR5yyHOsOwUfVEE0iF-VbIpuMJL_dhNnzo62XSPiEu-RvdUm9D8g")',
                  }}
                ></div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-text-main-light dark:text-white">
                    Maria G.
                  </span>
                  <div className="flex items-center text-xs text-yellow-500">
                    <span className="material-symbols-outlined text-[14px] fill-current">
                      star
                    </span>
                    <span className="ml-1 font-medium text-text-sec-light dark:text-text-sec-dark">
                      4.9
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="size-10 rounded-full bg-background-light dark:bg-[#3d314a] text-primary dark:text-white flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">
                    chat
                  </span>
                </button>
                <button className="size-10 rounded-full bg-background-light dark:bg-[#3d314a] text-primary dark:text-white flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">
                    call
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <nav className="fixed bottom-0 left-0 w-full bg-surface-light dark:bg-surface-dark border-t border-gray-100 dark:border-[#3d314a] pb-safe pt-2 px-6 z-40">
        <div className="flex justify-between items-end pb-4">
          <button className="flex flex-col items-center gap-1 text-primary w-16">
            <span className="material-symbols-outlined text-[28px] filled">
              home
            </span>
            <span className="text-[10px] font-bold">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-text-sec-light dark:text-text-sec-dark hover:text-primary dark:hover:text-white w-16 transition-colors">
            <span className="material-symbols-outlined text-[28px]">
              calendar_month
            </span>
            <span className="text-[10px] font-medium">Activity</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-text-sec-light dark:text-text-sec-dark hover:text-primary dark:hover:text-white w-16 transition-colors">
            <span className="material-symbols-outlined text-[28px]">
              account_balance_wallet
            </span>
            <span className="text-[10px] font-medium">Wallet</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-text-sec-light dark:text-text-sec-dark hover:text-primary dark:hover:text-white w-16 transition-colors">
            <span className="material-symbols-outlined text-[28px]">
              person
            </span>
            <span className="text-[10px] font-medium">Profile</span>
          </button>
        </div>
      </nav>
      <div className="h-24"></div>
    </div>
  );
}