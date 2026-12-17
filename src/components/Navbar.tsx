import { useEffect, useState } from "react";
import { NAV_ITEMS } from "../data/labData";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("main section[id]")];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Principal">
      <div className="wrap">
        <b>◆ TAI Lab</b>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={activeId === item.href ? "on" : undefined}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
