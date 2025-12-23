export default function SelectDriverScreen() {
  return (
    <div className="relative w-full max-w-md mx-auto bg-background-light dark:bg-background-dark shadow-2xl overflow-hidden min-h-screen flex flex-col">
      <div className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-primary/5">
        <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-primary-bg transition-colors text-text-main dark:text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold text-text-main dark:text-white tracking-tight">
          Select Your Driver
        </h1>
        <button className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-bg text-primary hover:bg-primary/20 transition-colors">
          <span className="material-symbols-outlined">tune</span>
        </button>
      </div>
      <div className="px-4 pt-4 pb-2">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-card border border-primary/5 flex items-center justify-between">
          <div className="flex flex-col gap-1 w-full">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[18px]">
                trip_origin
              </span>
              <p className="text-sm font-medium truncate dark:text-gray-200">
                123 Maple Avenue
              </p>
              <span className="material-symbols-outlined text-gray-300 text-[16px]">
                arrow_forward
              </span>
              <span className="material-symbols-outlined text-primary text-[18px]">
                location_on
              </span>
              <p className="text-sm font-medium truncate dark:text-gray-200">
                St. Mary's Hospital
              </p>
            </div>
            <div className="flex items-center gap-3 pl-[2px] mt-1">
              <span className="text-xs text-text-sub bg-primary-bg px-2 py-1 rounded-lg font-medium">
                15 min
              </span>
              <span className="text-xs text-text-sub">4.2 miles</span>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full overflow-x-auto hide-scrollbar pl-4 pr-4 py-3 flex gap-2.5">
        <button className="flex shrink-0 items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-white shadow-soft transition-transform active:scale-95">
          <span className="material-symbols-outlined text-[18px]">
            medical_services
          </span>
          <span className="text-sm font-medium">Medical Certified</span>
        </button>
        <button className="flex shrink-0 items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-text-main dark:text-gray-300 shadow-sm transition-transform active:scale-95">
          <span className="material-symbols-outlined text-[18px]">
            accessible
          </span>
          <span className="text-sm font-medium">Wheelchair Access</span>
        </button>
        <button className="flex shrink-0 items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-text-main dark:text-gray-300 shadow-sm transition-transform active:scale-95">
          <span className="material-symbols-outlined text-[18px]">
            elderly
          </span>
          <span className="text-sm font-medium">Senior Care</span>
        </button>
        <button className="flex shrink-0 items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-text-main dark:text-gray-300 shadow-sm transition-transform active:scale-95">
          <span className="material-symbols-outlined text-[18px]">
            volume_off
          </span>
          <span className="text-sm font-medium">Silent Ride</span>
        </button>
      </div>
      <div className="flex-1 px-4 py-2 space-y-4 pb-24 overflow-y-auto">
        <div className="group bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-soft hover:shadow-lg transition-all border border-transparent hover:border-primary/10 relative overflow-hidden">
          <div className="flex justify-between items-start mb-3">
            <div className="flex gap-3">
              <div className="relative">
                <div
                  className="w-14 h-14 rounded-full bg-gray-200 bg-cover bg-center border-2 border-white dark:border-gray-700 shadow-sm"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAecss6jSpbtv9Vyw9S9Y9W-JsTMaYLKK9TRXFCumU76K-nC3WzA9ht2BNOtuhczQAs7YfB96QcU9C9rdGiZkZfn38tCauke2dSLQbpoh3vxsTmiNuu0c_f0lG07NLvFo67RCw0lmm8hSVKIfBHvsAdBEUWmXyhfeDVVN9DgTysEy6QdAojcIxX9iD0mkN90YTWez2pyHRmzgt23iMmg0WRBHK6ncJC4eRjTyhvPbw08GTdiGC6Srlw4EM_uNVDFW4HjU_7LSzFGCA')",
                  }}
                ></div>
                <div className="absolute -bottom-1 -right-1 bg-white dark:bg-gray-800 rounded-full p-0.5 shadow-sm">
                  <span className="material-symbols-outlined text-green-500 text-[16px] filled bg-green-100 rounded-full p-0.5">
                    verified
                  </span>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg text-text-main dark:text-white flex items-center gap-1">
                  Sarah M.
                </h3>
                <div className="flex items-center gap-1 text-text-sub text-sm">
                  <span className="material-symbols-outlined text-yellow-400 text-[16px] filled">
                    star
                  </span>
                  <span className="font-semibold text-text-main dark:text-gray-200">
                    4.9
                  </span>
                  <span className="text-xs opacity-80">(124 trips)</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold text-primary">$24.50</p>
              <p className="text-xs font-medium text-text-sub bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-md inline-block">
                4 min away
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-xs font-medium border border-primary/5">
              <span className="material-symbols-outlined text-[14px]">
                medical_services
              </span>
              Certified Nurse Assistant
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary-bg text-text-sub text-xs font-medium">
              <span className="material-symbols-outlined text-[14px]">
                elderly
              </span>
              Senior Care
            </span>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-8 bg-gray-100 dark:bg-gray-700 rounded-md bg-contain bg-center bg-no-repeat"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuALiXdiCCn_DWTO1a2heVMIRb2LGmGD9M3hIsZKdr1ikQonTzoYhTTgm2VRC5HebFyEhfSXn-FT0TJaz4-cPTe-Id9Rk-SKDuBzYR_o679tfBM_rXt8jYicLjEI6Y4H8HHOWStTy8rW6B7YITQGnyKPIF_mNBk3VAQc7ujYl3SZSWZeH06aje8vv_XXI_FZ85qFrenzl92aSHwadjbOvfxUYDAV140QGChA9n63_Wo5s_m-HY54WrIQm6p4HGjziPPq-Sf_U0kMlZ8')",
                }}
              ></div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-text-main dark:text-white">
                  Toyota Sienna
                </span>
                <span className="text-xs text-text-sub">Wheelchair Access</span>
              </div>
            </div>
            <button className="bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/20 active:scale-95 transition-transform hover:bg-primary-light">
              Select
            </button>
          </div>
        </div>
        <div className="group bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-soft hover:shadow-lg transition-all border border-transparent hover:border-primary/10 relative overflow-hidden">
          <div className="flex justify-between items-start mb-3">
            <div className="flex gap-3">
              <div className="relative">
                <div
                  className="w-14 h-14 rounded-full bg-gray-200 bg-cover bg-center border-2 border-white dark:border-gray-700 shadow-sm"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAkKYhjEnkZrTyOEyGv5XQH_Ew0UYt1kJJlShB60BaPEhk22Hb6S1rTlViQXTLHkJIOB6LArj7oBmHl9k5J3-coTZjs5IlzQ87YD0kOHx2FSJcsI13WOgyQ6o_d7Pl4umHqJGS-FjMIwsHQgURkiuO5wv5AM21iyFhUJS3F7eEo95vCcLecyQlkjdbnMbGQI3BkCGpiA3J1If1kpwxWXCmKdiGDnLp5Rv199zSDOqXZz4C7Yel7lFbJUBKdKJpk1QuaNiXaaXvancc')",
                  }}
                ></div>
                <div className="absolute -bottom-1 -right-1 bg-white dark:bg-gray-800 rounded-full p-0.5 shadow-sm">
                  <span className="material-symbols-outlined text-green-500 text-[16px] filled bg-green-100 rounded-full p-0.5">
                    verified
                  </span>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg text-text-main dark:text-white flex items-center gap-1">
                  Emily R.
                </h3>
                <div className="flex items-center gap-1 text-text-sub text-sm">
                  <span className="material-symbols-outlined text-yellow-400 text-[16px] filled">
                    star
                  </span>
                  <span className="font-semibold text-text-main dark:text-gray-200">
                    5.0
                  </span>
                  <span className="text-xs opacity-80">(45 trips)</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold text-primary">$28.00</p>
              <p className="text-xs font-medium text-text-sub bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-md inline-block">
                8 min away
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-xs font-medium border border-primary/5">
              <span className="material-symbols-outlined text-[14px]">
                health_and_safety
              </span>
              Convalescence Support
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary-bg text-text-sub text-xs font-medium">
              <span className="material-symbols-outlined text-[14px]">
                ramp_right
              </span>
              Ramp Access
            </span>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-8 bg-gray-100 dark:bg-gray-700 rounded-md bg-contain bg-center bg-no-repeat"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCugjW0eDKathH3TmP-ojaLWJgjcy9zax1ToWLgqvOI-XIQT2J27XSu4lW2JbwiiJ5J04_q3s3sIvjfNo6XbVrfWv8ocL-eo1vFhzZiQnZwwW5xhZrgJcZSLM25zZaSUqjgSjVB-Qi5CGR7InhWKb_rkqSbLkp1Z9YmH5_0_tpEVs_wb0UXpSRAE3QYgvpHQKo6J0HPw96_f_Vf1qOHeDyDRYGLC9L41biEDY6SrjoZ3GE3FfruwytO8Dkf0GvFeHQ9YJYAcYt-HpA')",
                }}
              ></div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-text-main dark:text-white">
                  Honda CRV
                </span>
                <span className="text-xs text-text-sub">Comfort SUV</span>
              </div>
            </div>
            <button className="bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/20 active:scale-95 transition-transform hover:bg-primary-light">
              Select
            </button>
          </div>
        </div>
        <div className="group bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-soft hover:shadow-lg transition-all border border-transparent hover:border-primary/10 relative overflow-hidden opacity-90">
          <div className="flex justify-between items-start mb-3">
            <div className="flex gap-3">
              <div className="relative">
                <div
                  className="w-14 h-14 rounded-full bg-gray-200 bg-cover bg-center border-2 border-white dark:border-gray-700 shadow-sm"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBBez6tMy2ZGTB25WpUpwMVTVCMcCi0oWyeECeF8RglnhdoxjsrEJjxNHUOwkIfPgq13NmOUMD1L737lNRGAgJPhtoE5EvXN9v_lUku39rPlXQBhVcTj4BPIZ3wwbDI-3U8cf8mbrAmQ-FcKKntpc0ytGNt0DVgg3rUD6frnfXilY0HC0j5CtoDcTARAAiPEpWL_z1J1LFZOYEBVKikkSi8XHsGSDWCerT7uI_E4jsd9Ea4_HI9f70TpswToVloOUMmTRgFC_nQfgs')",
                  }}
                ></div>
                <div className="absolute -bottom-1 -right-1 bg-white dark:bg-gray-800 rounded-full p-0.5 shadow-sm">
                  <span className="material-symbols-outlined text-green-500 text-[16px] filled bg-green-100 rounded-full p-0.5">
                    verified
                  </span>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg text-text-main dark:text-white flex items-center gap-1">
                  Lisa K.
                </h3>
                <div className="flex items-center gap-1 text-text-sub text-sm">
                  <span className="material-symbols-outlined text-yellow-400 text-[16px] filled">
                    star
                  </span>
                  <span className="font-semibold text-text-main dark:text-gray-200">
                    4.8
                  </span>
                  <span className="text-xs opacity-80">(89 trips)</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold text-text-main dark:text-white">
                $21.00
              </p>
              <p className="text-xs font-medium text-text-sub bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-md inline-block">
                12 min away
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-700 text-text-sub text-xs font-medium">
              <span className="material-symbols-outlined text-[14px]">
                pets
              </span>
              Pet Friendly
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-700 text-text-sub text-xs font-medium">
              <span className="material-symbols-outlined text-[14px]">
                vaccines
              </span>
              Vaccinated
            </span>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-8 bg-gray-100 dark:bg-gray-700 rounded-md bg-contain bg-center bg-no-repeat"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAn2E4-6JkB4mldf7nn6YtW_n7eg4Dlji2aTWtskFWROGom9drNYmnOgWOqf8I0IxismRx_ICvG_iz4HzskZF2dqK2MeYC2oAeDsKs0bnt8GmmIlEcmkXFrWlXFAHcxpc2jC5m1JQ2ZUqk4HnutWjfWwsMLFFlSBO8DANdR7k-crV5bLV7fmxLJ_OmIJ5-nzFdBN6fLF5sHg6xJVTGHBn4Etd5-a145fxwJ5Q9XvL9kyQ-H16vKI-T9dKbeE9YFDOUxrEzY5y8c4rg')",
                }}
              ></div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-text-main dark:text-white">
                  Toyota Camry
                </span>
                <span className="text-xs text-text-sub">Standard Sedan</span>
              </div>
            </div>
            <button className="bg-primary-bg text-primary border border-primary/10 px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm hover:bg-primary/20 active:scale-95 transition-transform">
              Select
            </button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20">
        <button className="flex items-center gap-2 bg-text-main dark:bg-white text-white dark:text-black px-6 py-3 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all">
          <span className="material-symbols-outlined">map</span>
          <span className="font-bold text-sm">Map View</span>
        </button>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-background-light dark:from-background-dark to-transparent pointer-events-none z-10"></div>
    </div>
  );
}