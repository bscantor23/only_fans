import React from 'react';

function App() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-body text-white selection:bg-primary/30 min-h-screen">
      <div className="cinematic-grain"></div>
      <div className="relative flex min-h-screen flex-col overflow-x-hidden">
        {/* Header */}
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-white/5 bg-background-dark/80 px-6 py-4 backdrop-blur-xl md:px-16">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-3">
              <div className="text-primary">
                <svg className="size-8" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path clipRule="evenodd" d="M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd"></path>
                </svg>
              </div>
              <h2 className="font-display text-2xl font-black tracking-tighter">EPILOGUE</h2>
            </div>
            <nav className="hidden items-center gap-8 md:flex">
              <a className="text-sm font-medium transition-colors hover:text-primary" href="#">Live Now</a>
              <a className="text-sm font-medium transition-colors hover:text-primary" href="#">Models</a>
              <a className="text-sm font-medium transition-colors hover:text-primary" href="#">Categories</a>
              <a className="flex items-center gap-1 text-sm font-bold text-accent-gold" href="#">
                <span className="material-symbols-outlined text-[18px]">workspace_premium</span>
                VIP Join
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative hidden lg:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-white/40">search</span>
              <input className="h-10 w-64 rounded-lg border-none bg-white/5 pl-10 text-sm focus:ring-1 focus:ring-primary/50" placeholder="Search creators..." type="text" />
            </div>
            <button className="text-sm font-bold transition-colors hover:text-primary">Login</button>
            <button className="flex h-10 items-center justify-center rounded-lg bg-primary px-6 text-sm font-bold tracking-wide transition-all hover:scale-105 active:scale-95">
              Sign Up
            </button>
          </div>
        </header>

        <main className="flex-1">
          {/* Hero Section */}
          <section className="relative min-h-[85vh] w-full @container">
            <div className="absolute inset-0 bg-cover bg-center" data-alt="Blurred high-end fashion studio background" style={{ backgroundImage: 'linear-gradient(to right, #121212 20%, transparent 60%), linear-gradient(to bottom, transparent 60%, #121212 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAZqLQYvLXOZaf5jHWrXLqJVV2-gLDAUXv-EchY5j1IPxzDjI5_qENwVvTe74etcMKlOhg3XJbKTFpFuMPcjc2tRug-aQ3kbQM36A6X7dFcWjkwnDllsWFLfSaXU1RJXYZEUgNcje8EZ2tsrdsXbrJ46ggzKiViujQK89njkpp5kR05xQuqHHF42X40Pd9LniWzvUAAs9UOxlUzBXNv3YnSghNO3NwHS90CxZ3MXMllZsng9M0cFQbN_rhK20l4fAcJ87k7BCB_sls")' }}>
            </div>
            <div className="relative flex h-full min-h-[85vh] flex-col justify-center px-6 md:px-24">
              <div className="max-w-2xl space-y-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-accent-gold/30 bg-accent-gold/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-accent-gold">
                  <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
                  Elite Curated Content
                </div>
                <h1 className="font-display text-5xl font-black leading-[1.1] tracking-tight text-white md:text-7xl">
                  Elevate Your <span className="text-primary">Desire</span>.
                </h1>
                <p className="max-w-md text-lg leading-relaxed text-white/60">
                  Experience the pinnacle of exclusive content. Sophisticated, cinematic, and curated for the refined observer.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <button className="flex h-14 items-center justify-center rounded-xl bg-gradient-to-r from-primary to-primary/80 px-10 text-base font-black tracking-wide shadow-xl shadow-primary/20 transition-all hover:scale-105">
                    Explore Exclusive Content
                  </button>
                  <button className="flex h-14 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-8 text-base font-bold backdrop-blur-sm transition-all hover:bg-white/10">
                    View Models
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Live Now Section */}
          <section className="mx-auto max-w-[1400px] px-6 py-16 md:px-12">
            <div className="mb-10 flex items-end justify-between border-b border-white/5 pb-6">
              <div>
                <div className="flex items-center gap-3 text-accent-rose">
                  <span className="live-pulse block h-2 w-2 rounded-full bg-accent-rose"></span>
                  <span className="text-xs font-black uppercase tracking-widest">Live Now</span>
                </div>
                <h2 className="font-display mt-2 text-3xl font-bold tracking-tight">The Elite Circle</h2>
              </div>
              <a className="flex items-center gap-2 text-sm font-bold text-primary/80 transition-colors hover:text-primary" href="#">
                View All Live
                <span className="material-symbols-outlined">trending_flat</span>
              </a>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {/* Model Card 1 */}
              <div className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-surface-dark transition-all hover:-translate-y-2">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" data-alt="Elegant model in high fashion attire" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBMNIGDpro9AQERi_zem5OgHeL7vhY7IBwqqUSrfnpj9NXgYwsrjBuABbjO-EMaprW1KPkZG87gRQk6LWu-G-NZEDSEQ4sHxqtHlVeeQlUNfXV9clvR1Y7M7ykyg6l7_Ygw3nr9w26UKp2RxLtT2blloIa-78-CxXqalsMkro5ZxUn4pIhgyx3wg7b6lRKK9igrv2oDgh5chm3SDe5oRRC7MbAmbdHfC0SYjlfb1GGMXByryZdMLCBcm4Y3y830G3dYkD9t4VkD6KE")' }}>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent opacity-80"></div>
                <div className="absolute inset-0 p-5 flex flex-col justify-between">
                  <div className="flex justify-end">
                    <span className="rounded-lg bg-black/40 px-2 py-1 text-[10px] font-bold backdrop-blur-md flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">visibility</span> 1.2k
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold">Sasha Bloom</h3>
                    <div className="mt-1 flex flex-wrap gap-2">
                      <span className="text-[10px] font-bold text-white/50">#GLAMOUR</span>
                      <span className="text-[10px] font-bold text-white/50">#CATWALK</span>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-primary/20 opacity-0 transition-opacity group-hover:opacity-100"></div>
              </div>
              {/* Model Card 2 */}
              <div className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-surface-dark transition-all hover:-translate-y-2">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" data-alt="Editorial style portrait of a model" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC_kr7vvew8mHLP9gz7_GBh1WcduoI25PGZeMSqVkPBAcjhccnrAznQWpMuXskTyImDrbvaUBgqTykDvvD6G926tYq5Fx3lJ-V5xnfYnrNPIfN2YPcdzNpeJy2aSZSENXP4KgeyhCQpcZ_B83hqQhIHVimUaZYof2e1uztAU6buCttf2xihnenCNhOMb62xsg37yqwg-e6Pi-vMVzEYh_eGGrC5p6Igg3mdcr59igZwKhoEdL9RViFk6k6Qegu_k2M8qy5x3Vg9ldQ")' }}>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent opacity-80"></div>
                <div className="absolute inset-0 p-5 flex flex-col justify-between">
                  <div className="flex justify-end">
                    <span className="rounded-lg bg-black/40 px-2 py-1 text-[10px] font-bold backdrop-blur-md flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">visibility</span> 842
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold">Elena V</h3>
                    <div className="mt-1 flex flex-wrap gap-2">
                      <span className="text-[10px] font-bold text-white/50">#EDITORIAL</span>
                      <span className="text-[10px] font-bold text-white/50">#LUXURY</span>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-primary/20 opacity-0 transition-opacity group-hover:opacity-100"></div>
              </div>
              {/* Model Card 3 */}
              <div className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-surface-dark transition-all hover:-translate-y-2">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" data-alt="Sophisticated female model posing" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAv0fw4MNGGjfT-vBnwfmBUyHGzNZGBbx80zGg2XCxHIF1e2P8wXi4XCcPKecs1kST3aDGucB1H8rtnRJ_I6Q3XpVKryur4AFF8zraIa5RVGzE5ubLKj0kduRRT6_WnHKUjRycQJi2GHfrEf_tPFygd0-rzeouh5VxnhGAuwgaLeh_IyQhMsGe-sjNXo_7_NT2GEoQWUmNMfyEziE9BJxi8H6-oJS2Xt_H-K4KFyE-FIO62rkvg5d-oDwDARdszow0G2I7EmFsyRgg")' }}>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent opacity-80"></div>
                <div className="absolute inset-0 p-5 flex flex-col justify-between">
                  <div className="flex justify-end">
                    <span className="rounded-lg bg-black/40 px-2 py-1 text-[10px] font-bold backdrop-blur-md flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">visibility</span> 2.5k
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold">Jade Pierce</h3>
                    <div className="mt-1 flex flex-wrap gap-2">
                      <span className="text-[10px] font-bold text-white/50">#COUTURE</span>
                      <span className="text-[10px] font-bold text-white/50">#PARIS</span>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-primary/20 opacity-0 transition-opacity group-hover:opacity-100"></div>
              </div>
              {/* Model Card 4 */}
              <div className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-surface-dark transition-all hover:-translate-y-2">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" data-alt="Close up artistic model shot" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC4aj-p93V_-AClMrlBPPU7p0iHwn4xK9UIUZK3u0tOpYswKu34MDujWfINv7YBnuHZ-pdoH8vPs24Jtco-RdH4NHqbPzuvqDEORQblDJmTyZG24mRXwKraQGN0Cx75Z8rUQvVxko4C8rYO20ZsG-cBfSp17LddI3N1WjLokTGC9krDZrOziwtrRiWebjCpomHKeLdlJ9dvQj-kRSpmtaQ7u9BAPY8joIPUUmnixawBJwPpRbCfiFm6koZf3t30f_H7R8JT0mNPDIY")' }}>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent opacity-80"></div>
                <div className="absolute inset-0 p-5 flex flex-col justify-between">
                  <div className="flex justify-end">
                    <span className="rounded-lg bg-black/40 px-2 py-1 text-[10px] font-bold backdrop-blur-md flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">visibility</span> 1.1k
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold">Mila Rose</h3>
                    <div className="mt-1 flex flex-wrap gap-2">
                      <span className="text-[10px] font-bold text-white/50">#LIFESTYLE</span>
                      <span className="text-[10px] font-bold text-white/50">#MINIMAL</span>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-primary/20 opacity-0 transition-opacity group-hover:opacity-100"></div>
              </div>
            </div>
          </section>

          {/* Rising Stars Banner */}
          <section className="bg-surface-dark py-12">
            <div className="mx-auto max-w-[1400px] px-6 md:px-12">
              <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
                <div className="text-center md:text-left">
                  <h2 className="font-display text-4xl font-bold tracking-tight">Rising Stars</h2>
                  <p className="mt-2 text-white/50">Discover the next generation of creators.</p>
                </div>
                <div className="flex gap-4">
                  <div className="flex -space-x-3 overflow-hidden">
                    <img alt="" className="inline-block h-12 w-12 rounded-full ring-2 ring-surface-dark" data-alt="Avatar of rising model 1" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsZg4Au4gm6jEKEPgISp3Grob-IW1tv_0ptB-hK6-XrJCi8NtlObLg9uNzZC-v3tZHm-vHuNn6W7WNv8cNz7SaL8c1FPAl5oqw1kNxGIaAtbK1yL2jnQa-c54b-T2JLSuOboNn_-DVCPVXQmtBKcqrP1hmX21lCh-G-Q8QSJ3kIiOA0FZZ4etCGR-_P-Z_L74qqDSWurm-QebxEWDCpNgxOGRFCPd5tCEEdyhal2bBKIEQq8dmZgcrCk1mZuE4KkeXtKOORkjNqtg" />
                    <img alt="" className="inline-block h-12 w-12 rounded-full ring-2 ring-surface-dark" data-alt="Avatar of rising model 2" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBG7ApmENRc-dy04eMamyOD0tGqiL--7XBZQ_VmY7--uDTzhdEYdAvrQCVxyPWNoZ4rgwVQqPYpFjHa9iccB_TDqQ8GrRQOq4C41AfpIABPi1gGL9o2W9jT4bmO-4ajoS8bkXLWROnFpNnaXWejm4pfVAXtmS9J66sAbMx8rsdDDo7EDa3atcw2WJGwecVp_dVjOINKbR51TPl4JAgx27kjEGpAP3-HKEnkd4jfQHGTfHqjsf2QM1-zQCYiYy42nNzO8G-wW1iRhGo" />
                    <img alt="" className="inline-block h-12 w-12 rounded-full ring-2 ring-surface-dark" data-alt="Avatar of rising model 3" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGsTAMqXWTlT1UvXVYGvm_PFbMEzgSsdBY7HyuQCc6G7n542YMwJ3R3o-88UGxdNXSPYNjeE4MiLD_wHfast8wlocAi8LBrUIqXxsQmiLE9M5Fhoggf-JfRtHGA79zTVSrSUyoJrCCVvopHLy3V5TIlP9WANpX_KTOlj4kUYF2-FOdFWVrLN75iCUqGfiEUD9Jo2n1lea43w9GYSSDodKQJAOlPcRWWthC6tK5NNuYr_gkO0SNe41CkxZ0e7ws8PyhbsEPcE8OTrM" />
                  </div>
                  <button className="flex h-12 items-center justify-center rounded-lg border border-accent-gold/40 px-6 text-sm font-bold text-accent-gold transition-colors hover:bg-accent-gold/10">
                    Join the Waitlist
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Trust Features */}
          <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-12">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-3xl">verified_user</span>
                </div>
                <h4 className="font-display text-xl font-bold">Verified Creators</h4>
                <p className="mt-3 text-sm leading-relaxed text-white/50">Every creator on Epilogue undergoes a rigorous identification process.</p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-gold/10 text-accent-gold">
                  <span className="material-symbols-outlined text-3xl">lock</span>
                </div>
                <h4 className="font-display text-xl font-bold">Secure Transactions</h4>
                <p className="mt-3 text-sm leading-relaxed text-white/50">Industry-leading encryption ensures your privacy and billing security.</p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-rose/10 text-accent-rose">
                  <span className="material-symbols-outlined text-3xl">support_agent</span>
                </div>
                <h4 className="font-display text-xl font-bold">VIP Support</h4>
                <p className="mt-3 text-sm leading-relaxed text-white/50">Round-the-clock dedicated assistance for all premium members.</p>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-white/5 bg-background-dark px-6 py-16 md:px-12 lg:px-24">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid grid-cols-2 gap-12 md:grid-cols-4 lg:grid-cols-5">
              <div className="col-span-2 lg:col-span-1">
                <div className="flex items-center gap-2">
                  <div className="text-primary">
                    <svg className="size-6" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                      <path clipRule="evenodd" d="M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd"></path>
                    </svg>
                  </div>
                  <span className="font-display text-xl font-black tracking-tighter">EPILOGUE</span>
                </div>
                <p className="mt-6 text-sm text-white/40 leading-relaxed">
                  The world's premier platform for high-end cinematic content and exclusive live experiences.
                </p>
              </div>
              <div>
                <h5 className="text-xs font-black uppercase tracking-widest text-white">Platform</h5>
                <ul className="mt-6 space-y-4">
                  <li><a className="text-sm text-white/50 transition-colors hover:text-primary" href="#">Live Now</a></li>
                  <li><a className="text-sm text-white/50 transition-colors hover:text-primary" href="#">Browse Models</a></li>
                  <li><a className="text-sm text-white/50 transition-colors hover:text-primary" href="#">Upcoming Events</a></li>
                  <li><a className="text-sm text-white/50 transition-colors hover:text-primary" href="#">Categories</a></li>
                </ul>
              </div>
              <div>
                <h5 className="text-xs font-black uppercase tracking-widest text-white">Support</h5>
                <ul className="mt-6 space-y-4">
                  <li><a className="text-sm text-white/50 transition-colors hover:text-primary" href="#">Help Center</a></li>
                  <li><a className="text-sm text-white/50 transition-colors hover:text-primary" href="#">Safety Center</a></li>
                  <li><a className="text-sm text-white/50 transition-colors hover:text-primary" href="#">Contact Us</a></li>
                  <li><a className="text-sm text-white/50 transition-colors hover:text-primary" href="#">Report Issues</a></li>
                </ul>
              </div>
              <div>
                <h5 className="text-xs font-black uppercase tracking-widest text-white">Legal</h5>
                <ul className="mt-6 space-y-4">
                  <li><a className="text-sm text-white/50 transition-colors hover:text-primary" href="#">Terms of Service</a></li>
                  <li><a className="text-sm text-white/50 transition-colors hover:text-primary" href="#">Privacy Policy</a></li>
                  <li><a className="text-sm text-white/50 transition-colors hover:text-primary" href="#">18 U.S.C. 2257</a></li>
                  <li><a className="text-sm text-white/50 transition-colors hover:text-primary" href="#">Cookie Settings</a></li>
                </ul>
              </div>
            </div>
            <div className="mt-16 flex flex-col items-center justify-between border-t border-white/5 pt-8 md:flex-row">
              <p className="text-xs text-white/30">© 2024 Epilogue Media Group. All rights reserved.</p>
              <div className="mt-6 flex gap-6 md:mt-0">
                <a className="text-white/30 transition-colors hover:text-primary" href="#"><span className="material-symbols-outlined">brand_awareness</span></a>
                <a className="text-white/30 transition-colors hover:text-primary" href="#"><span className="material-symbols-outlined">photo_camera</span></a>
                <a className="text-white/30 transition-colors hover:text-primary" href="#"><span className="material-symbols-outlined">movie</span></a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
