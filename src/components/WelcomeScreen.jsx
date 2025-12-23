export default function WelcomeScreen() {
  return (
    <div className="relative flex h-full min-h-screen w-full flex-col justify-between max-w-md mx-auto shadow-2xl bg-background-light dark:bg-background-dark">
      <header className="flex flex-col items-center pt-10 px-6">
        <h1 className="text-[#141019] dark:text-white tracking-tight text-[32px] font-bold leading-tight text-center">
          Around the Way Girl
        </h1>
        <div className="mt-1 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
          <span className="text-xs font-medium text-primary dark:text-white/80 uppercase tracking-widest">
            Mobility for Her
          </span>
        </div>
      </header>
      <main className="flex-1 flex flex-col justify-center py-6">
        <div className="w-full relative">
          <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-4 px-6 pb-6 pt-2">
            <div className="snap-center shrink-0 w-full relative aspect-[3/4] rounded-2xl overflow-hidden group shadow-lg shadow-primary/10">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAup2WeeuQraBVWeM_3OePVsSNZTPPZgZ5mt5xpviQuYwVfvJFDvDNL36dBoFzwC9QJ2R7Nn1e6FEUiilPr6H796LjhvDp1EuwFzpUIDXZDug3HaW-vNpu_zapOaJts7hLTYz6UFToTHZ2OMwyr4I1IxLzwgArjv6hAxnHDUMRqXdyED0aGAn3Cm3SS4DF8DGyt31_yP9E8elJJkllPaNh6fXFUnPFe0lWpiLaid0lTd2K7abWa4n_ApOEdfNVvMRDH3uhj4ph0iPk')",
                }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white translate-y-2 group-hover:translate-y-0 transition-transform">
                <div className="mb-2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <span className="material-symbols-outlined text-white">
                    medical_services
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-1">Compassionate Care</h3>
                <p className="text-sm text-white/90 leading-relaxed font-light">
                  Specialized assistance for seniors and medical appointments.
                </p>
              </div>
            </div>
            <div className="snap-center shrink-0 w-full relative aspect-[3/4] rounded-2xl overflow-hidden group shadow-lg shadow-primary/10">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDJnJKbOZ40sp23FGRilRAEqmZb1K5aBa1cCerG9Md_i9Rt2afdmf5K52PSaEKprH7miRP-vtSBm-x-lILf0MU6qJClS6xGqA6dJtXrw6oW14ukqnglW83yccP0Bcfruv56T5a4tv9ZKAtaYjZBNd9Z6wxF3w1SQux5_BLSzp4g1Xruf2Lloa8yQoafIJiGOoKPCZYTf2aqdIsoVDzxLli2RmMOkOm_c8141bLwOn7zTdxTZR7ET9SJNuWXee1vWVydbBE31Bb4AsA')",
                }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white translate-y-2 group-hover:translate-y-0 transition-transform">
                <div className="mb-2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <span className="material-symbols-outlined text-white">
                    verified_user
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-1">Women-Driven</h3>
                <p className="text-sm text-white/90 leading-relaxed font-light">
                  Safe, vetted women drivers for your peace of mind.
                </p>
              </div>
            </div>
            <div className="snap-center shrink-0 w-full relative aspect-[3/4] rounded-2xl overflow-hidden group shadow-lg shadow-primary/10">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBXwrHxx8Tgzyk-QaZpiqwYz2A79T8ZnHC3rJrSnEvX9zD_-r7GwwQ0ZNzt3kW07T8Fdou2mtJU2LmaLTBZXQwDQkb0BF8IZyEnFc9GUcosc1DGrvqrEhEmveTX5YZUxEp5-lvjhnInc1C8ax2hA3OsTHXX8uAkjRiHYud_Mr0UUURZPB0ydESUrrUoRO7ym6eIhBBjmqSQ5EMp_UOUflqR7XELpP0L13JROQUY637CTI8781IDb5A4lzIF304jUmbfTPAk1ZOfcTM')",
                }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white translate-y-2 group-hover:translate-y-0 transition-transform">
                <div className="mb-2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <span className="material-symbols-outlined text-white">
                    groups
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-1">Community First</h3>
                <p className="text-sm text-white/90 leading-relaxed font-light">
                  Building a safer transportation network for everyone.
                </p>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-2">
            <button
              aria-label="Slide 1"
              className="w-8 h-1.5 rounded-full bg-primary transition-all"
            ></button>
            <button
              aria-label="Slide 2"
              className="w-1.5 h-1.5 rounded-full bg-primary/20 hover:bg-primary/40 transition-all"
            ></button>
            <button
              aria-label="Slide 3"
              className="w-1.5 h-1.5 rounded-full bg-primary/20 hover:bg-primary/40 transition-all"
            ></button>
          </div>
        </div>
        <div className="px-6 mt-8 text-center">
          <h2 className="text-[#141019] dark:text-white tracking-tight text-[28px] font-bold leading-tight mb-3">
            Care in Motion
          </h2>
          <p className="text-[#141019]/70 dark:text-white/70 text-base font-normal leading-relaxed max-w-xs mx-auto">
            Reliable, women-driven transportation for medical staff, seniors,
            and recovery travel.
          </p>
        </div>
      </main>
      <footer className="px-6 pb-10 pt-4">
        <div className="flex flex-col gap-4">
          <button className="flex w-full items-center justify-center rounded-xl h-14 px-5 bg-primary text-white text-[17px] font-bold leading-normal tracking-wide shadow-lg shadow-primary/25 hover:bg-primary/90 active:scale-[0.98] transition-all">
            Get Started
          </button>
          <button className="flex w-full items-center justify-center rounded-xl h-14 px-5 bg-transparent border border-primary/20 dark:border-white/20 text-primary dark:text-white text-[17px] font-semibold leading-normal tracking-wide hover:bg-primary/5 dark:hover:bg-white/5 active:scale-[0.98] transition-all">
            I already have an account
          </button>
        </div>
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-500">
            By joining, you agree to our{" "}
            <a
              className="underline hover:text-primary dark:hover:text-white transition-colors"
              href="#"
            >
              Terms of Service
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}