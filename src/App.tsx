import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { motion } from "motion/react";
import { destinations, crew, technology } from "./data.json";

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
const pages = ["home", "destination", "crew", "technology"];
const titles = [
  "",
  "Pick your destination",
  "Meet your crew",
  "Space launch 101",
];
const groups = [[], destinations, crew, technology];
const slug = (name: string) => name.toLowerCase().replaceAll(" ", "-");
function Header({ section }: { section: number }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!open) return;
    const content = document.querySelector<HTMLElement>(".content")!;
    content.inert = true;
    nav.current?.querySelector("a")?.focus();

    const mobile = window.matchMedia("(max-width: 720px)");
    function closeOnResize() {
      if (!mobile.matches) {
        if (document.activeElement === toggle.current)
          nav.current?.querySelector("a")?.focus();
        setOpen(false);
      }
    }
    mobile.addEventListener("change", closeOnResize);
    return () => {
      content.inert = false;
      mobile.removeEventListener("change", closeOnResize);
    };
  }, [open]);

  return (
    <header
      onKeyDown={(e) => {
        if (!open) return;
        if (e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
        if (e.key === "Tab") {
          const last =
            nav.current?.querySelector<HTMLAnchorElement>("a:last-child");
          if (e.shiftKey && e.target === toggle.current) {
            e.preventDefault();
            last?.focus();
          } else if (!e.shiftKey && e.target === last) {
            e.preventDefault();
            toggle.current?.focus();
          }
        }
      }}
    >
      <Link inert={open} to="/" aria-label="Home">
        <img className="logo" src="/assets/shared/logo.svg" alt="" />
      </Link>
      <button
        ref={toggle}
        className="menu"
        aria-expanded={open}
        aria-controls="navigation"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        <img
          src={
            open
              ? "/assets/shared/icon-close.svg"
              : "/assets/shared/icon-hamburger.svg"
          }
          alt=""
        />
      </button>
      <nav ref={nav} id="navigation" className={open ? "open" : ""}>
        {pages.map((page, i) => (
          <Link
            key={page}
            onClick={() => setOpen(false)}
            aria-current={section === i ? "page" : undefined}
            to={i ? "/" + page : "/"}
          >
            <b>0{i}</b>
            {page}
          </Link>
        ))}
      </nav>
    </header>
  );
}
function Home() {
  return (
    <main>
      <div>
        <h1 tabIndex={-1}>
          So, you want to travel to <span>Space</span>
        </h1>
        <p>
          Let’s face it; if you want to go to space, you might as well genuinely
          go to outer space and not hover kind of on the edge of it. Well sit
          back, and relax because we’ll give you a truly out of this world
          experience!
        </p>
      </div>
      <Link className="explore" to="/destination">
        Explore
      </Link>
    </main>
  );
}
function Details({ section, index }: { section: number; index: number }) {
  const item = groups[section][index];
  const controls = (
    <div className="choices">
      {groups[section].map(({ name }, i) => (
        <Link
          key={name}
          aria-label={name}
          aria-current={index === i ? "page" : undefined}
          to={"/" + pages[section] + "/" + slug(name)}
        >
          {section === 1 ? name : section === 3 ? i + 1 : null}
        </Link>
      ))}
    </div>
  );
  const images = item.images;
  return (
    <main>
      <h1 tabIndex={-1}>
        <b>0{section}</b>
        {titles[section]}
      </h1>
      <div className="layout">
        <motion.picture
          key={item.name}
          initial={!reduceMotion && { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55 }}
        >
          {"portrait" in images ? (
            <>
              <source
                media="(min-width: 1024px)"
                srcSet={"/" + images.portrait.slice(2)}
              />
              <img src={"/" + images.landscape.slice(2)} alt={item.name} />
            </>
          ) : (
            <img src={"/" + images.webp.slice(2)} alt={item.name} />
          )}
        </motion.picture>
        <div className="details">
          {section === 1 && controls}
          <article aria-live="polite">
            <motion.div
              key={index}
              initial={!reduceMotion && { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {section !== 1 && (
                <small>
                  {"role" in item ? item.role : "The terminology..."}
                </small>
              )}
              <h2>{item.name}</h2>
              <p>{"bio" in item ? item.bio : item.description}</p>
              {"distance" in item && (
                <dl>
                  <div>
                    <dt>Avg. distance</dt>
                    <dd>{item.distance}</dd>
                  </div>
                  <div>
                    <dt>Est. travel time</dt>
                    <dd>{item.travel}</dd>
                  </div>
                </dl>
              )}
            </motion.div>
          </article>
          {section === 2 && controls}
        </div>
        {section === 3 && controls}
      </div>
    </main>
  );
}
function NotFound() {
  return (
    <main>
      <div>
        <h1 tabIndex={-1}>
          Page not found <span>404</span>
        </h1>
        <p>
          We’ve drifted off course. The page you’re looking for doesn’t exist.
          Return home to plan your next journey.
        </p>
      </div>
      <Link className="explore" to="/">
        Go home
      </Link>
    </main>
  );
}

export default function App() {
  const location = useLocation();
  const { pathname } = location;
  const previous = useRef({ location, section: -1 });
  const [page, id, extra] = pathname.slice(1).replace(/\/$/, "").split("/");
  const route = pages.indexOf(page || "home");
  const index = id ? groups[route]?.findIndex((x) => slug(x.name) === id) : 0;
  const section = index < 0 || extra !== undefined ? -1 : route;
  useEffect(() => {
    document.title =
      (section < 0
        ? "404 – Page not found"
        : (groups[section][index]?.name ?? "Home")) + " | Space Tourism";
  }, [section, index]);
  useEffect(() => {
    const from = previous.current;
    previous.current = { location, section };
    if (from.location === location) return;
    const detail = section > 0 && from.section === section;
    if (detail) return;
    window.scrollTo(0, 0);
    document
      .querySelector<HTMLElement>("main h1")
      ?.focus({ preventScroll: true });
  }, [location, section]);
  return (
    <div className={"page " + (pages[section] ?? "home")}>
      <Header key={location.key} section={section} />
      <motion.div
        className="content"
        key={section}
        initial={!reduceMotion && { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        {section < 0 ? (
          <NotFound />
        ) : section ? (
          <Details section={section} index={index} />
        ) : (
          <Home />
        )}
      </motion.div>
    </div>
  );
}
