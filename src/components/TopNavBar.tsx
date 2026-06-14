export default function TopNavBar({ title = "Global Procurement" }: { title?: string }) {
  return (
    <header className="h-16 fixed top-0 right-0 left-0 md:left-sidebar-width z-50 bg-surface dark:bg-surface-dim border-b border-outline-variant shadow-sm flex justify-between items-center px-margin-mobile md:px-margin-desktop w-full md:w-auto">
      <div className="flex items-center gap-4">
        <span className="material-symbols-outlined md:hidden cursor-pointer">menu</span>
        <div className="font-headline-md text-headline-md font-extrabold text-primary hidden md:block">{title}</div>
      </div>
      <div className="flex items-center gap-6">
        {/* Navigation Links */}
        <nav className="hidden md:flex gap-6">
          <a className="font-label-md text-label-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors px-2 py-1 rounded" href="#">Dubai</a>
          <a className="font-label-md text-label-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors px-2 py-1 rounded" href="#">China</a>
          <a className="font-label-md text-label-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors px-2 py-1 rounded" href="#">Bangladesh</a>
        </nav>
        <div className="flex items-center gap-3">
          <button className="w-8 h-8 flex items-center justify-center rounded-full text-primary dark:text-primary-fixed-dim hover:bg-surface-container-high transition-colors scale-95 active:scale-100 transition-transform">
            <span className="material-symbols-outlined text-[20px]">notifications</span>
          </button>
          <button className="w-8 h-8 items-center justify-center rounded-full text-primary dark:text-primary-fixed-dim hover:bg-surface-container-high transition-colors scale-95 active:scale-100 transition-transform hidden sm:flex">
            <span className="material-symbols-outlined text-[20px]">sms</span>
          </button>
          <button className="w-8 h-8 items-center justify-center rounded-full text-primary dark:text-primary-fixed-dim hover:bg-surface-container-high transition-colors scale-95 active:scale-100 transition-transform hidden sm:flex">
            <span className="material-symbols-outlined text-[20px]">language</span>
          </button>
          <div className="w-8 h-8 rounded-full overflow-hidden border border-outline-variant cursor-pointer ml-2">
            <img alt="Manager Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4WzYAhDlbmdaAwSY8Mv4ZwXuaaKto9dYfz8Vc4urb2djFxg91j0K5HQu7lguxygyqXF0ybLBhauYm6K_h25Q8GDjlFEdWu8rmy-O6NnTP0A8T7uSWd-MQ-G5NY4Rf7e2QG-5liCjTj2qD8PDgwhCRD05yPuNmO51_wwKYZXKaBnfteDvWbUOwBAGCBFhe2RAimKhy08GOuaGYKMZxQZeSmJfTW3A2XsuuB0fclRzP9SAI7ECYiDntCci976upuxFfwmIKUELLVZw"/>
          </div>
        </div>
      </div>
    </header>
  );
}
