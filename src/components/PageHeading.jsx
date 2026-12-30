export default function PageHeading({ title, description, eyebrow = 'DAILY BASKET' }) {
  return <div className="page-heading"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>;
}
