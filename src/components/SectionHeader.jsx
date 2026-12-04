import './SectionHeader.css';

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  as = 'h2',
  align = 'center',
}) {
  const HeadingTag = as;

  return (
    <header className={`section-header section-header--${align}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <HeadingTag className="section-header__title font-display">
        {title}
      </HeadingTag>
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </header>
  );
}
