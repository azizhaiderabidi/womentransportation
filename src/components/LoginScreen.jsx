export default function LoginScreen() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-surface-light dark:bg-surface-dark rounded-2xl shadow-soft overflow-hidden transition-colors duration-300">
        <div className="relative h-48 w-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent dark:from-primary/20"></div>
          <div
            className="h-full w-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBVC1kxhJx6bBdtSzF2UAdpblZM8jQijogi4V-rmEiZgyBLYubwwOna_ZO4oEa8S_M9Y1nLHxxurKLYa3lekYNf-6oGh-Kkbc_uU72jECib1iEkdczSEHnOjeinHfaBDpoYY1BKVY2YwB0q5D7cz4kP-EonwLQZ5efDWZS1y47castzrlJ3lH8au0w2FAsXVJQrRtQEtN8kGYOzpuFCDshM5Ob9P_ht99oz1L7Scj1htF7eVNYHueG3e2qAb56G4B0JdGrYAUSi6ik')",
            }}
          ></div>
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-surface-light dark:bg-surface-dark rounded-full p-1 shadow-lg flex items-center justify-center">
            <div className="w-full h-full rounded-full bg-primary/10 flex items-center justify-center text-primary dark:text-white">
              <span className="material-symbols-outlined text-[40px]">
                health_and_safety
              </span>
            </div>
          </div>
        </div>
        <div className="px-6 pb-8 pt-12">
          <div className="text-center mb-8">
            <h1 className="text-text-light dark:text-text-dark text-2xl font-bold tracking-tight mb-2">
              Safe Travel, Simplified.
            </h1>
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-base leading-relaxed">
              Trusted rides for women, seniors, and care providers.
            </p>
          </div>
          <div className="bg-background-light dark:bg-background-dark p-1 rounded-xl flex mb-8 relative">
            <label className="flex-1 relative cursor-pointer group">
              <input
                defaultChecked
                className="peer sr-only"
                name="auth-mode"
                type="radio"
                value="signup"
              />
              <div className="py-3 px-4 text-center rounded-lg text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark transition-all peer-checked:bg-surface-light dark:peer-checked:bg-surface-dark peer-checked:text-primary dark:peer-checked:text-white peer-checked:shadow-sm">
                Sign Up
              </div>
            </label>
            <label className="flex-1 relative cursor-pointer group">
              <input
                className="peer sr-only"
                name="auth-mode"
                type="radio"
                value="login"
              />
              <div className="py-3 px-4 text-center rounded-lg text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark transition-all peer-checked:bg-surface-light dark:peer-checked:bg-surface-dark peer-checked:text-primary dark:peer-checked:text-white peer-checked:shadow-sm">
                Log In
              </div>
            </label>
          </div>
          <form
            className="space-y-5"
            onSubmit={(event) => {
              event.preventDefault();
            }}
          >
            <div className="space-y-1.5">
              <label
                className="text-sm font-medium text-text-light dark:text-text-dark ml-1"
                htmlFor="phone"
              >
                Mobile Number
              </label>
              <div className="relative flex items-center">
                <div className="absolute left-0 top-0 bottom-0 pl-4 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">
                    call
                  </span>
                </div>
                <input
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-lg placeholder:text-gray-400 dark:placeholder:text-gray-600"
                  id="phone"
                  placeholder="+1 (555) 000-0000"
                  type="tel"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label
                className="text-sm font-medium text-text-light dark:text-text-dark ml-1"
                htmlFor="email"
              >
                Email Address
              </label>
              <div className="relative flex items-center">
                <div className="absolute left-0 top-0 bottom-0 pl-4 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">
                    mail
                  </span>
                </div>
                <input
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-lg placeholder:text-gray-400 dark:placeholder:text-gray-600"
                  id="email"
                  placeholder="name@example.com"
                  type="email"
                />
              </div>
            </div>
            <button
              className="w-full py-4 mt-4 bg-primary hover:bg-primary-hover text-white rounded-xl font-semibold text-lg shadow-lg shadow-primary/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
              type="submit"
            >
              <span>Continue</span>
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </button>
          </form>
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-3 bg-surface-light dark:bg-surface-dark text-text-secondary-light dark:text-text-secondary-dark">
                Or continue with
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-surface-light dark:bg-surface-dark hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path
                  className="text-text-light dark:text-white"
                  d="M12.0003 20.45C6.90875 20.45 2.65349 16.657 2.05149 11.75H12.0003V7.937H1.94434C1.98064 7.647 2.02989 7.363 2.09039 7.087C2.96964 3.05 6.89274 0.45 12.0003 0.45C14.5422 0.45 16.8226 1.348 18.6186 2.84L15.7042 5.67C14.8569 4.956 13.5933 4.45 12.0003 4.45C8.80784 4.45 6.09674 6.643 5.12999 9.547H21.8493C21.9056 10.038 21.9348 10.537 21.9348 11.045C21.9348 16.516 17.6536 20.45 12.0003 20.45Z"
                  fill="currentColor"
                  style={{ fillOpacity: 1 }}
                ></path>
              </svg>
              <span className="text-sm font-medium text-text-light dark:text-text-dark">
                Apple
              </span>
            </button>
            <button className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-surface-light dark:bg-surface-dark hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <svg
                className="h-5 w-5"
                viewBox="0 0 48 48"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
                  fill="#FFC107"
                ></path>
                <path
                  d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
                  fill="#FF3D00"
                ></path>
                <path
                  d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
                  fill="#4CAF50"
                ></path>
                <path
                  d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
                  fill="#1976D2"
                ></path>
              </svg>
              <span className="text-sm font-medium text-text-light dark:text-text-dark">
                Google
              </span>
            </button>
          </div>
          <div className="mt-8 text-center">
            <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
              By continuing, you agree to our
              <a
                className="text-primary font-medium hover:underline"
                href="#"
              >
                Terms of Service
              </a>
              and
              <a
                className="text-primary font-medium hover:underline"
                href="#"
              >
                Privacy Policy
              </a>
              .
            </p>
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
              <a
                className="inline-flex items-center gap-1.5 text-sm text-text-secondary-light dark:text-text-secondary-dark hover:text-primary transition-colors"
                href="#"
              >
                <span className="material-symbols-outlined text-[18px]">
                  help
                </span>
                <span>Need help signing in?</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}