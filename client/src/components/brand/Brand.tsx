/* SOCIALMOON / BPOlytix — the supplied brand artwork, cleaned for the web and composed as a live signature. */
type Tone = "light" | "dark";

const SOCIALMOON_MARK = "/brand/socialmoon-mark.png";
const SOCIALMOON_LOGO = "/brand/socialmoon-logo.png";
const ALLIANCE_BANNER = "/brand/bpolytix-socialmoon-banner.jpg";

export function SocialmoonMark({
  className = "",
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <img
      className={className}
      src={SOCIALMOON_MARK}
      alt={label ?? ""}
      width={320}
      height={206}
      loading="eager"
      decoding="async"
    />
  );
}

export function SocialmoonLogo({
  tone = "dark",
  className = "",
  label = "SocialMoon",
}: {
  tone?: Tone;
  className?: string;
  label?: string;
}) {
  return (
    <img
      className={`${className} socialmoon-logo ${tone === "light" ? "is-light" : ""}`}
      src={SOCIALMOON_LOGO}
      alt={label}
      width={256}
      height={261}
      loading="lazy"
      decoding="async"
    />
  );
}

/* The partner signature mirrors the supplied "BPOlytix powered by SocialMoon" lockup.
   The artwork is presented as a brand plate so the supplied mark keeps its intended contrast. */
export function BrandAlliance({
  tone = "dark",
  className = "",
  socialmoonHref = "https://www.socialmoon.in/",
  bpolytixHref = "https://bpolytix.in",
}: {
  tone?: Tone;
  className?: string;
  socialmoonHref?: string;
  bpolytixHref?: string;
}) {
  return (
    <figure className={`brand-alliance ${tone === "light" ? "is-light" : ""} ${className}`}>
      <div className="alliance-art">
        <img
          src={ALLIANCE_BANNER}
          alt="BPOlytix — powered by SocialMoon"
          width={992}
          height={332}
          loading="lazy"
          decoding="async"
        />
      </div>
      <figcaption className="alliance-meta">
        <span className="alliance-kicker">Operating partnership / 2026</span>
        <span className="alliance-links">
          <a href={bpolytixHref} target="_blank" rel="noopener">
            BPOlytix <span aria-hidden="true">↗</span>
          </a>
          <span aria-hidden="true" className="alliance-slash">/</span>
          <a href={socialmoonHref} target="_blank" rel="noopener">
            SocialMoon <span aria-hidden="true">↗</span>
          </a>
        </span>
      </figcaption>
    </figure>
  );
}
