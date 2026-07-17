import Coffee from "./coffee";
export function Footer() {
  return (
    <footer>
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-darktext">
        {/* Left */}
        <p>© {new Date().getFullYear()} Haylee Quarles</p>

        {/* Right */}
        <div className="flex gap-6 items-center">
          <Coffee />
          <a
            href="https://github.com/quarlesh"
            target="_blank"
            className="hover:text-button transition"
          >
            GitHub
          </a>

          <a
            href="mailto:quarleshaylee@gmail.com"
            className="hover:text-button transition"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
