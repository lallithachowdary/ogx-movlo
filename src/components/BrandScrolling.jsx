
import "./BrandScrolling.css";

const brands = [
  { name: "OGX", style: "ogx" },
  { name: "ORGANIZATION", style: "organization" },
  { name: "MAILBOX", style: "mailbox" },
  { name: "TEAMSPACE", style: "teamspace" },
  { name: "STORAGE", style: "storage" },
  { name: "CONNECT", style: "connect" },
];

function BrandGroup() {
  return (
    <div className="brand-group">
      {brands.map((brand) => (
        <div
          className={`brand-logo brand-${brand.style}`}
          key={brand.name}
        >
          {brand.name}
        </div>
      ))}
    </div>
  );
}

function BrandScrolling() {
  return (
    <div className="brand-scrolling">
      <p className="brand-caption">
        One organization. Every connection in one place.
      </p>

      <div className="brand-marquee">
        <div className="brand-track">
          <BrandGroup />
          <BrandGroup />
        </div>
      </div>
    </div>
  );
}

export default BrandScrolling;
