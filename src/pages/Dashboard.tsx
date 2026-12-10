import {
  useDeferredValue,
  useRef,
  useState,
  type ChangeEvent,
  type PointerEvent,
} from "react";
import { Link, useSearchParams } from "react-router";
import { Diamond } from "../components/brand/Emblem.tsx";
import { Price } from "../components/shop/Price.tsx";
import { ProductCard } from "../components/shop/ProductCard.tsx";
import { Icon } from "../components/ui/Icon.tsx";
import { Picture } from "../components/ui/Picture.tsx";
import { Reveal } from "../components/ui/Reveal.tsx";
import { CATEGORY_NAME } from "../data/collections.ts";
import { PHOTOS } from "../data/photos.ts";
import { useCart } from "../hooks/useCart.ts";
import { useCatalog } from "../hooks/useCatalog.ts";
import { useTitle } from "../hooks/useTitle.ts";
import { applyFilters, readFilters, SORTS, type Sort } from "../lib/filters.ts";
import { freshSlugs } from "../lib/fresh.ts";
import { greeting, plural } from "../lib/format.ts";
import { glideTo } from "../lib/scroll.ts";
import { session } from "../lib/session.ts";
import { openCart } from "../lib/ui.ts";
import type { Category } from "../types/catalog.ts";
import "./dashboard.css";

type Patch = Partial<Record<"category" | "edit" | "sort" | "q", string>>;

export default function Dashboard() {
  useTitle("Dashboard");
  const { products, collections } = useCatalog();
  const user = session.useStore((s) => s.user);
  const { count } = useCart();
  const [params, setParams] = useSearchParams();
  const filters = readFilters(params);
  // Typing updates the grid at once; the address bar catches up a moment later.
  const [text, setText] = useState(filters.q);
  const query = useDeferredValue(text);
  const typing = useRef(0);
  const rail = useRef<HTMLUListElement>(null);

  const fresh = freshSlugs(products);
  const shown = applyFilters(products, { ...filters, q: query });
  const first = user?.name.split(" ")[0] ?? "there";
  const categories = (Object.keys(CATEGORY_NAME) as Category[]).filter((c) =>
    products.some((p) => p.category === c),
  );
  const active = Boolean(
    filters.category ||
    filters.edit ||
    filters.q ||
    text ||
    filters.sort !== "new",
  );
  const edit = collections.find((c) => c.slug === filters.edit);
  const trending = [...products]
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 8);
  const star =
    products.find((p) => p.slug === "saanjh-georgette-party-saree") ?? products[0];

  /** Change filters in the address, so Back from a product lands on the same list. */
  const change = (patch: Patch) => {
    const next = new URLSearchParams(location.search);
    for (const [key, value] of Object.entries(patch)) {
      if (value && !(key === "sort" && value === "new")) next.set(key, value);
      else next.delete(key);
    }
    setParams(next, { replace: true, preventScrollReset: true });
  };
  /** After a filter changes the list length, put the filter bar back under the header instead of letting the page drift. */
  const keep = () => {
    const bar = document.querySelector<HTMLElement>(".bar");
    if (bar && bar.getBoundingClientRect().top < window.innerHeight * 0.7)
      glideTo("wardrobe");
  };
  const type = (e: ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
    clearTimeout(typing.current);
    typing.current = window.setTimeout(
      () => change({ q: e.target.value.trim() }),
      250,
    );
  };
  const reset = () => {
    clearTimeout(typing.current);
    setText("");
    setParams({}, { replace: true, preventScrollReset: true });
  };
  const shopNew = () => {
    change({ sort: "new", category: "", edit: "", q: "" });
    setText("");
    glideTo("wardrobe");
  };
  const pickEdit = (slug: string) => {
    change({ edit: filters.edit === slug ? "" : slug });
    if (filters.edit !== slug) glideTo("wardrobe");
  };
  const slide = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: dir * el.clientWidth * 0.8,
      behavior: calm ? "auto" : "smooth",
    });
  };
  // The photograph leans a little towards the pointer. Two custom properties, nothing re-rendered.
  const lean = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--mx",
      (((e.clientX - box.left) / box.width) * 2 - 1).toFixed(3),
    );
    e.currentTarget.style.setProperty(
      "--my",
      (((e.clientY - box.top) / box.height) * 2 - 1).toFixed(3),
    );
  };

  return (
    <div className="dash">
      <section className="hero" aria-labelledby="hello" onPointerMove={lean}>
        <svg
          className="hero-diamond"
          viewBox="0 0 100 100"
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <path d="M50 1 99 50 50 99 1 50Z" />
        </svg>
        <div className="inner hero-in">
          <div className="hero-copy">
            <p className="pill">Wedding season 2026 · Indian wear</p>
            <h1 id="hello" className="display">
              <span>{greeting()},</span>
              <span>{first}.</span>
            </h1>
            <p className="hero-text">
              Style is a choice. Pick yours from {products.length} pieces made
              to be worn out, in cloth that lasts.
            </p>
            <div className="hero-cta">
              <button type="button" className="btn" onClick={shopNew}>
                Shop new arrivals
                <Icon name="right" className="icon-arrow" />
              </button>
              <button
                type="button"
                className="link"
                onClick={() => glideTo("wardrobe")}
              >
                Browse everything
              </button>
            </div>
            <ul className="stats">
              <li>
                <button type="button" onClick={openCart}>
                  <span className="stat-n num">{count}</span>
                  <span className="stat-l">in your cart</span>
                </button>
              </li>
              <li>
                <button type="button" onClick={shopNew}>
                  <span className="stat-n num">{fresh.size}</span>
                  <span className="stat-l">new this fortnight</span>
                </button>
              </li>
              <li>
                <button type="button" onClick={() => glideTo("wardrobe")}>
                  <span className="stat-n num">{products.length}</span>
                  <span className="stat-l">pieces to browse</span>
                </button>
              </li>
            </ul>
          </div>

          <div className="hero-art">
            <div className="hero-frame cut">
              <Picture
                photo={PHOTOS.sariPinkOrange}
                sizes="(max-width: 1000px) 90vw, 36vw"
                eager
                quiet
              />
            </div>
            <span className="hero-badge display" aria-hidden="true">
              New
              <br />
              in
            </span>
            <Link
              to={`/product/${star.slug}`}
              className="hero-tag"
              viewTransition
            >
              <span>
                <b>{star.name}</b>
                <Price product={star} />
              </span>
              <Icon name="right" className="icon-arrow" />
            </Link>
          </div>
        </div>
      </section>

      <Reveal as="section" className="feature" aria-labelledby="feature-title">
        <div className="feature-copy">
          <p className="pill">Just arrived</p>
          <h2 id="feature-title" className="display">
            Wedding season,
            <br />
            woven in silk.
          </h2>
          <p>
            Banarasi, Kanjivaram and chanderi sarees, with lehengas and suits to match. Handloom silk, real zari, made to be worn again.
          </p>
          <button type="button" className="btn btn-yellow" onClick={shopNew}>
            Shop the edit
            <Icon name="right" className="icon-arrow" />
          </button>
        </div>
        <div className="feature-art">
          <Picture
            photo={PHOTOS.bridalGold}
            sizes="(max-width: 900px) 100vw, 60vw"
            quiet
            className="feature-photo"
          />
        </div>
      </Reveal>

      <section className="trend" aria-labelledby="trend-title">
        <div className="inner">
          <div className="section-head">
            <h2 id="trend-title" className="display">
              Trending now
            </h2>
            <div className="rail-arrows">
              <button
                type="button"
                className="round"
                aria-label="Scroll back"
                onClick={() => slide(-1)}
              >
                <Icon name="left" />
              </button>
              <button
                type="button"
                className="round"
                aria-label="Scroll forward"
                onClick={() => slide(1)}
              >
                <Icon name="right" />
              </button>
            </div>
          </div>
        </div>
        <ul className="rail" ref={rail}>
          {trending.map((p, i) => (
            <li key={p.slug}>
              <ProductCard
                product={p}
                fresh={fresh.has(p.slug)}
                rank={i + 1}
                sizes="(max-width: 700px) 62vw, 24vw"
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="edits inner" aria-labelledby="edits-title">
        <div className="section-head">
          <h2 id="edits-title" className="display">
            Shop by edit
          </h2>
          <p className="muted">Three ways into the wardrobe.</p>
        </div>
        <ul>
          {collections.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={i * 90}>
              <button
                type="button"
                className="edit"
                aria-pressed={filters.edit === c.slug}
                onClick={() => pickEdit(c.slug)}
              >
                <span className="edit-photo cut">
                  <Picture
                    photo={c.photo}
                    ratio={0.82}
                    sizes="(max-width: 700px) 100vw, 30vw"
                    quiet
                  />
                  <span className="edit-no display" aria-hidden="true">
                    0{i + 1}
                  </span>
                </span>
                <span className="edit-text">
                  <span className="edit-name display">{c.name}</span>
                  <span className="muted">{c.line}</span>
                  <span className="edit-go">
                    {filters.edit === c.slug ? "Showing now" : "Shop the edit"}
                    <Icon name="right" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </section>

      <section
        className="wardrobe"
        id="wardrobe"
        aria-labelledby="wardrobe-title"
      >
        <div className="inner wardrobe-head">
          <h2 id="wardrobe-title" className="display">
            The wardrobe
          </h2>
          <p className="count muted" role="status">
            {plural(shown.length, "piece")}
            {edit && <> in {edit.name}</>}
            {query.trim() && <> for "{query.trim()}"</>}
          </p>
        </div>

        <div className="bar">
          <div className="inner bar-inner">
            <div className="chips" role="group" aria-label="Category">
              <button
                type="button"
                aria-pressed={!filters.category}
                onClick={() => {
                  change({ category: "" });
                  keep();
                }}
              >
                All
              </button>
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={filters.category === c}
                  onClick={() => {
                    change({ category: c });
                    keep();
                  }}
                >
                  {CATEGORY_NAME[c]}
                </button>
              ))}
            </div>
            <div className="bar-tools">
              <label className="search">
                <Icon name="search" />
                <span className="hidden-text">Search the wardrobe</span>
                <input
                  type="text"
                  enterKeyHint="search"
                  autoComplete="off"
                  placeholder="Search"
                  value={text}
                  onChange={type}
                />
              </label>
              <label className="sort">
                <span className="hidden-text">Sort by</span>
                <select
                  value={filters.sort}
                  onChange={(e) => {
                    change({ sort: e.target.value as Sort });
                    keep();
                  }}
                >
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
                <Icon name="down" />
              </label>
            </div>
          </div>
        </div>

        <div className="results inner">
          {active && (
            <p className="clear">
              <Diamond size={9} />
              <button type="button" className="link" onClick={reset}>
                Clear all filters
              </button>
            </p>
          )}

          {shown.length ? (
            <ul className="grid">
              {shown.map((p, i) => (
                <Reveal as="li" key={p.slug} delay={(i % 4) * 70}>
                  <ProductCard product={p} fresh={fresh.has(p.slug)} />
                </Reveal>
              ))}
            </ul>
          ) : (
            <div className="none">
              <p className="display">Nothing matches that.</p>
              <p className="muted">
                Try a different word, or look at everything.
              </p>
              <button type="button" className="btn" onClick={reset}>
                Show the whole wardrobe
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
