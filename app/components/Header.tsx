import { useEffect } from "react";
import { Search, ChevronDown } from "lucide-react";
import { nav, links, routes, destination } from "../navigation";
import { clinic, aids, brands } from "../content";
import { WhatsAppLink } from "./WhatsApp";
type Props = {
  path: string;
  call: React.ReactNode;
  menu: boolean;
  drop: string;
  query: string;
  setMenu: (v: boolean) => void;
  setDrop: (v: string) => void;
  setQuery: (v: string) => void;
  select: (v: string) => void;
  closeMenu: () => void;
  options: string[];
};
export function Header({
  path,
  call,
  menu,
  drop,
  query,
  setMenu,
  setDrop,
  setQuery,
  select,
  closeMenu,
  options,
}: Props) {
  useEffect(() => {
    const desktop = window.matchMedia("(min-width:981px)");
    const reset = () => {
      setMenu(false);
      setDrop("");
      setQuery("");
    };
    desktop.addEventListener("change", reset);
    return () => desktop.removeEventListener("change", reset);
  }, [setMenu, setDrop, setQuery]);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") closeMenu();
      }}
    >
      <div className="bar wrap">
        <a href="/#home" onClick={closeMenu}>
          <img className="logo" src="/logo.png" alt={clinic.name} />
        </a>
        <nav className={menu ? "expanded" : ""}>
          {nav.map((n, i) =>
            i === 2 || i === 3 ? (
              <div className="dropdown" key={n}>
                <a
                  className="catalogTitle"
                  href={routes[links[i]]}
                  onClick={closeMenu}
                  aria-current={
                    path.startsWith(routes[links[i]]) ? "page" : undefined
                  }
                >
                  {n}
                </a>
                <button
                  className="catalogToggle"
                  aria-label={"Show " + n + " menu"}
                  aria-controls={drop === n ? links[i] + "-menu" : undefined}
                  aria-expanded={drop === n}
                  onClick={() => setDrop(drop === n ? "" : n)}
                >
                  <span>{n}</span>
                  <ChevronDown />
                </button>
                {drop === n && (
                  <aside id={links[i] + "-menu"}>
                    <a onClick={closeMenu} href={destination(links[i], path)}>
                      All {n}
                    </a>
                    {(i === 2 ? options.slice(0, 6) : brands).map((v) => (
                      <a
                        key={v}
                        onClick={closeMenu}
                        href={
                          i === 2
                            ? "/hearing-aids/" +
                              aids[options.indexOf(v)][2].split("-")[0]
                            : "/brands/" + v.toLowerCase()
                        }
                      >
                        {v}
                      </a>
                    ))}
                  </aside>
                )}
              </div>
            ) : (
              <a
                aria-current={routes[links[i]] === path ? "page" : undefined}
                key={n}
                onClick={closeMenu}
                href={destination(links[i], path)}
              >
                {n}
              </a>
            ),
          )}
        </nav>
        <div className="contact">
          {call}
          <WhatsAppLink />
        </div>
        <button
          className="burger"
          aria-label="Toggle navigation"
          aria-expanded={menu}
          onClick={() => {
            closeMenu();
            setMenu(!menu);
          }}
        >
          <span />
          <span />
          <span />
        </button>
        {menu && (
          <button
            aria-label="Dismiss menu"
            className="shade"
            onClick={closeMenu}
          />
        )}
        <div className="search" onFocus={() => setMenu(false)}>
          <Search />
          <input
            type="search"
            placeholder="Search by Product name or Brand"
            aria-label="Search hearing aids and brands"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <aside>
              {options
                .filter((v) =>
                  (v + " " + (aids[options.indexOf(v)]?.[0] || ""))
                    .toLowerCase()
                    .includes(query.toLowerCase()),
                )
                .map((v) => (
                  <button key={v} onClick={() => select(v)}>
                    {v}
                  </button>
                ))}
              <button onClick={closeMenu}>Clear search</button>
            </aside>
          )}
        </div>
      </div>
    </header>
  );
}
