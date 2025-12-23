export default function ScheduleRideScreen() {
  return (
    <div className="relative flex h-full min-h-screen w-full flex-col max-w-md mx-auto bg-background-light dark:bg-background-dark overflow-x-hidden shadow-2xl">
      <header className="flex items-center justify-between p-5 pb-2 sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm">
        <button
          aria-label="Go back"
          className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          <span
            className="material-symbols-outlined text-text-main-light dark:text-text-main-dark"
            style={{ fontSize: "24px" }}
          >
            arrow_back_ios_new
          </span>
        </button>
        <h1 className="text-xl font-bold tracking-tight flex-1 text-center pr-10">
          Schedule Ride
        </h1>
      </header>
      <div className="px-6 py-4">
        <div className="flex justify-between items-end mb-2">
          <p className="text-primary font-semibold text-sm">Step 1 of 3</p>
          <p className="text-text-sub-light dark:text-text-sub-dark text-xs font-medium">
            Ride Details
          </p>
        </div>
        <div className="h-2 w-full bg-primary/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
            style={{ width: "33%" }}
          ></div>
        </div>
      </div>
      <div className="flex-1 flex flex-col gap-8 px-6 pb-28 pt-2">
        <section>
          <h2 className="text-lg font-bold mb-4 px-1">Where to?</h2>
          <div className="relative flex flex-col bg-surface-light dark:bg-surface-dark rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-4">
            <div className="absolute left-8 top-10 bottom-10 w-0.5 bg-gray-200 dark:bg-gray-700 pointer-events-none border-l border-dashed border-gray-300 dark:border-gray-600"></div>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex-shrink-0 z-10 bg-surface-light dark:bg-surface-dark">
                <span
                  className="material-symbols-outlined text-primary"
                  style={{ fontSize: "24px" }}
                >
                  my_location
                </span>
              </div>
              <div className="flex-1">
                <label className="block text-xs font-medium text-text-sub-light dark:text-text-sub-dark mb-1">
                  Pickup Location
                </label>
                <input
                  className="w-full bg-background-light dark:bg-black/20 border-0 border-b border-gray-200 dark:border-gray-700 focus:border-primary focus:ring-0 px-0 py-1 text-base font-medium text-text-main-light dark:text-text-main-dark placeholder:text-gray-400 rounded-none transition-colors"
                  placeholder="Enter pickup"
                  type="text"
                  defaultValue="Current Location"
                />
              </div>
            </div>
            <button
              aria-label="Swap locations"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-background-light dark:bg-white/5 rounded-full flex items-center justify-center hover:bg-primary/10 hover:text-primary transition-colors border border-gray-100 dark:border-gray-700 shadow-sm"
            >
              <span
                className="material-symbols-outlined"
                style={{ fontSize: "20px" }}
              >
                swap_vert
              </span>
            </button>
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 z-10 bg-surface-light dark:bg-surface-dark">
                <span
                  className="material-symbols-outlined text-red-500"
                  style={{ fontSize: "24px" }}
                >
                  location_on
                </span>
              </div>
              <div className="flex-1">
                <label className="block text-xs font-medium text-text-sub-light dark:text-text-sub-dark mb-1">
                  Drop-off Destination
                </label>
                <input
                  className="w-full bg-background-light dark:bg-black/20 border-0 border-b-0 px-0 py-1 text-base font-medium text-text-main-light dark:text-text-main-dark placeholder:text-gray-400 focus:ring-0 rounded-none"
                  placeholder="Where are you going?"
                  type="text"
                />
              </div>
            </div>
          </div>
        </section>
        <section>
          <h2 className="text-lg font-bold mb-4 px-1">When?</h2>
          <div className="grid grid-cols-2 gap-4">
            <button className="flex flex-col items-start p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-800 shadow-sm hover:border-primary/50 transition-all group text-left">
              <div className="bg-primary/10 p-2 rounded-lg mb-3 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: "20px" }}
                >
                  calendar_month
                </span>
              </div>
              <span className="text-xs text-text-sub-light dark:text-text-sub-dark font-medium">
                Date
              </span>
              <span className="text-base font-semibold mt-0.5">Today</span>
            </button>
            <button className="flex flex-col items-start p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-800 shadow-sm hover:border-primary/50 transition-all group text-left">
              <div className="bg-primary/10 p-2 rounded-lg mb-3 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: "20px" }}
                >
                  schedule
                </span>
              </div>
              <span className="text-xs text-text-sub-light dark:text-text-sub-dark font-medium">
                Time
              </span>
              <span className="text-base font-semibold mt-0.5">Now</span>
            </button>
          </div>
        </section>
        <section>
          <h2 className="text-lg font-bold mb-4 px-1">Ride Purpose</h2>
          <div className="grid grid-cols-2 gap-3">
            <label className="cursor-pointer relative group">
              <input
                defaultChecked
                className="peer sr-only"
                name="purpose"
                type="radio"
              />
              <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-surface-light dark:bg-surface-dark border-2 border-transparent peer-checked:border-primary peer-checked:bg-primary/5 shadow-sm transition-all h-full text-center">
                <div className="mb-2 p-2 bg-gray-50 dark:bg-white/5 rounded-full peer-checked:bg-white peer-checked:text-primary transition-colors">
                  <span
                    className="material-symbols-outlined text-3xl"
                    style={{ fontSize: "32px" }}
                  >
                    elderly
                  </span>
                </div>
                <span className="text-sm font-semibold peer-checked:text-primary">
                  Senior
                </span>
              </div>
              <div className="absolute top-2 right-2 opacity-0 peer-checked:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-primary text-xl font-bold">
                  check_circle
                </span>
              </div>
            </label>
            <label className="cursor-pointer relative group">
              <input className="peer sr-only" name="purpose" type="radio" />
              <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-surface-light dark:bg-surface-dark border-2 border-transparent peer-checked:border-primary peer-checked:bg-primary/5 shadow-sm transition-all h-full text-center">
                <div className="mb-2 p-2 bg-gray-50 dark:bg-white/5 rounded-full peer-checked:bg-white peer-checked:text-primary transition-colors">
                  <span
                    className="material-symbols-outlined text-3xl"
                    style={{ fontSize: "32px" }}
                  >
                    stethoscope
                  </span>
                </div>
                <span className="text-sm font-semibold peer-checked:text-primary">
                  Medical
                </span>
              </div>
              <div className="absolute top-2 right-2 opacity-0 peer-checked:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-primary text-xl font-bold">
                  check_circle
                </span>
              </div>
            </label>
            <label className="cursor-pointer relative group">
              <input className="peer sr-only" name="purpose" type="radio" />
              <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-surface-light dark:bg-surface-dark border-2 border-transparent peer-checked:border-primary peer-checked:bg-primary/5 shadow-sm transition-all h-full text-center">
                <div className="mb-2 p-2 bg-gray-50 dark:bg-white/5 rounded-full peer-checked:bg-white peer-checked:text-primary transition-colors">
                  <span
                    className="material-symbols-outlined text-3xl"
                    style={{ fontSize: "32px" }}
                  >
                    prescriptions
                  </span>
                </div>
                <span className="text-sm font-semibold peer-checked:text-primary">
                  Pharmacy
                </span>
              </div>
              <div className="absolute top-2 right-2 opacity-0 peer-checked:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-primary text-xl font-bold">
                  check_circle
                </span>
              </div>
            </label>
            <label className="cursor-pointer relative group">
              <input className="peer sr-only" name="purpose" type="radio" />
              <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-surface-light dark:bg-surface-dark border-2 border-transparent peer-checked:border-primary peer-checked:bg-primary/5 shadow-sm transition-all h-full text-center">
                <div className="mb-2 p-2 bg-gray-50 dark:bg-white/5 rounded-full peer-checked:bg-white peer-checked:text-primary transition-colors">
                  <span
                    className="material-symbols-outlined text-3xl"
                    style={{ fontSize: "32px" }}
                  >
                    healing
                  </span>
                </div>
                <span className="text-sm font-semibold peer-checked:text-primary">
                  Recovery
                </span>
              </div>
              <div className="absolute top-2 right-2 opacity-0 peer-checked:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-primary text-xl font-bold">
                  check_circle
                </span>
              </div>
            </label>
          </div>
        </section>
        <section>
          <h2 className="text-lg font-bold mb-4 px-1">Special Assistance</h2>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between p-4 bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <span className="material-symbols-outlined">accessible</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-sm">
                    Wheelchair Access
                  </span>
                  <span className="text-xs text-text-sub-light dark:text-text-sub-dark">
                    Vehicle with lift
                  </span>
                </div>
              </div>
              <label
                className="flex items-center cursor-pointer relative"
                htmlFor="toggle-wheelchair"
              >
                <input
                  className="sr-only peer"
                  id="toggle-wheelchair"
                  type="checkbox"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 dark:peer-focus:ring-primary/40 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
              </label>
            </div>
            <div className="flex items-center justify-between p-4 bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600 dark:text-purple-400">
                  <span className="material-symbols-outlined">
                    volunteer_activism
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-sm">Companion</span>
                  <span className="text-xs text-text-sub-light dark:text-text-sub-dark">
                    Door-to-door assist
                  </span>
                </div>
              </div>
              <label
                className="flex items-center cursor-pointer relative"
                htmlFor="toggle-companion"
              >
                <input
                  className="sr-only peer"
                  id="toggle-companion"
                  type="checkbox"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 dark:peer-focus:ring-primary/40 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
              </label>
            </div>
            <div className="flex items-center justify-between p-4 bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-600 dark:text-orange-400">
                  <span className="material-symbols-outlined">
                    hourglass_top
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-sm">Slow Boarding</span>
                  <span className="text-xs text-text-sub-light dark:text-text-sub-dark">
                    Extra time needed
                  </span>
                </div>
              </div>
              <label
                className="flex items-center cursor-pointer relative"
                htmlFor="toggle-slow"
              >
                <input
                  className="sr-only peer"
                  id="toggle-slow"
                  type="checkbox"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 dark:peer-focus:ring-primary/40 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </section>
      </div>
      <div className="fixed bottom-0 left-0 right-0 p-5 bg-white/90 dark:bg-[#19131f]/95 backdrop-blur-md border-t border-gray-100 dark:border-gray-800 shadow-2xl z-50 max-w-md mx-auto">
        <button className="w-full bg-primary hover:bg-primary-light active:bg-primary-light text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/25 transition-transform active:scale-[0.98] flex items-center justify-center gap-2">
          <span>Review Booking</span>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: "20px" }}
          >
            arrow_forward
          </span>
        </button>
        <div className="flex items-center justify-center gap-1.5 mt-3 text-primary/70 dark:text-primary-soft/60">
          <span
            className="material-symbols-outlined"
            style={{ fontSize: "16px" }}
          >
            verified_user
          </span>
          <p className="text-xs font-medium">
            All drivers are verified &amp; care-trained
          </p>
        </div>
      </div>
    </div>
  );
}