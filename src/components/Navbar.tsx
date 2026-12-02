import { Menu, Moon, Sun, TvMinimal, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { useTheme } from "next-themes";
import { useState } from "react";

const navItems = [
  { href: "/projects", label: "Projects" },
  { href: "/opensource", label: "Contributions" },
  { href: "/blogs", label: "Blogs" },
];

const themes = [
  { theme: "system", icon: TvMinimal },
  { theme: "light", icon: Sun },
  { theme: "dark", icon: Moon },
];

const Navbar = () => {
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const currentTheme = theme ?? "system";
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex w-auto max-w-[90%] items-center justify-between gap-4 rounded-full px-5 py-2.5"
      style={{
        background: "rgba(15, 15, 15, 0.65)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255, 255, 255, 0.12)",
        boxShadow:
          "0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
      }}
    >
      <div className="flex h-10 w-full items-center justify-between gap-4 px-2">
        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          className="shrink-0 text-lg font-normal tracking-normal text-foreground sm:text-xl hover:opacity-80 transition-opacity"
          style={{ fontFamily: "Amsterdam Handwriting" }}
        >
          @Sameerkhan
        </Link>

        {/* Desktop Nav */}
        <div className="hidden sm:flex flex-1 items-center justify-end gap-1 pr-3">
          {navItems.map(({ href, label }) => {
            const isActive = location.pathname.startsWith(href);
            const itemClass = `rounded-lg px-3 py-1.5 text-[13px] font-normal transition-all duration-200 ${
              isActive
                ? "text-white bg-white/[0.08]"
                : "text-white/60 hover:text-white hover:bg-white/[0.04]"
            }`;
            return (
              <Link key={label} to={href} className={itemClass}>
                {label}
              </Link>
            );
          })}
        </div>

        <div
          className="hidden sm:block h-5 w-px shrink-0 bg-white/10 mx-2"
          aria-hidden="true"
        />

        <div className="hidden sm:flex shrink-0 items-center">
          <Tabs
            value={currentTheme}
            onValueChange={(v) => setTheme(v as "light" | "dark" | "system")}
          >
            <TabsList
              className="flex rounded-full gap-1 p-1"
              style={{
                background: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              {themes.map(({ theme, icon: Icon }) => (
                <TabsTrigger
                  key={theme}
                  value={theme}
                  className="h-6 w-6 rounded-full flex items-center justify-center bg-transparent text-white/50 transition-colors hover:text-white data-[state=active]:bg-white/10 data-[state=active]:text-white!"
                >
                  <Icon className="size-[16px]" />
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Mobile Toggle Button */}
        <button
          className="relative w-9 h-9 flex sm:hidden items-center justify-center p-2 text-white/60 hover:text-white rounded-md hover:bg-white/5 transition-colors duration-200"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <Menu
            className={`absolute transition-all duration-200 ease-in-out ${
              isOpen ? "opacity-0" : "opacity-100"
            }`}
            size={20}
          />
          <X
            className={`absolute transition-all duration-300 ease-in-out ${
              isOpen ? "opacity-100" : "opacity-0"
            }`}
            size={20}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`sm:hidden absolute top-16 left-1/2 -translate-x-1/2 w-full max-w-[90%] px-4 py-4 flex flex-col gap-4 rounded-3xl transition-all ease-in-out duration-200 origin-top ${
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
        style={{
          background: "rgba(15, 15, 15, 0.80)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          boxShadow: "0 12px 40px rgba(0, 0, 0, 0.4)",
        }}
      >
        <div className="flex flex-col gap-1">
          {navItems.map(({ href, label }) => {
            const isActive = location.pathname.startsWith(href);
            const itemClass = `rounded-lg px-3 py-2.5 text-[15px] font-normal tracking-tight transition-all duration-200 ${
              isActive
                ? "bg-white/[0.08] text-white"
                : "text-white/60 hover:text-white hover:bg-white/[0.04]"
            }`;
            return (
              <Link
                key={label}
                to={href}
                onClick={() => setIsOpen(false)}
                className={itemClass}
              >
                {label}
              </Link>
            );
          })}
        </div>

        <div className="h-px w-full bg-white/10" aria-hidden="true" />

        <div className="flex items-center justify-between px-1">
          <span className="text-[15px] font-normal tracking-tight text-white/60">
            Theme
          </span>
          <Tabs
            value={currentTheme}
            onValueChange={(v) => setTheme(v as "light" | "dark" | "system")}
          >
            <TabsList
              className="flex rounded-full gap-1 p-1"
              style={{
                background: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              {themes.map(({ theme, icon: Icon }) => (
                <TabsTrigger
                  key={theme}
                  value={theme}
                  className="h-6 w-6 rounded-full flex items-center justify-center bg-transparent text-white/50 transition-colors hover:text-white data-[state=active]:bg-white/10 data-[state=active]:text-white!"
                >
                  <Icon className="size-[16px]" />
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
