import { useId, useState } from 'react';
import './TrendChart.css';

export default function TrendChart({
  title,
  yAxisLabel,
  unitLabel,
  sourceLabel,
  series,
  minValue,
  maxValue,
}) {
  const [activeIndex, setActiveIndex] = useState(series.length - 1);
  const gradientId = useId();

  const width = 560;
  const height = 280;
  const padLeft = 56;
  const padRight = 24;
  const padTop = 28;
  const padBottom = 42;

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const minYear = series[0].year;
  const maxYear = series[series.length - 1].year;
  const rangeY = maxValue - minValue || 1;

  const getX = (year) => padLeft + ((year - minYear) / (maxYear - minYear)) * plotW;
  const getY = (val) => padTop + plotH - ((val - minValue) / rangeY) * plotH;

  const points = series.map((item) => ({
    ...item,
    x: getX(item.year),
    y: getY(item.value),
  }));

  const linePath = points
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
    padTop + plotH
  ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`;

  const yTicks = 4;
  const yTickValues = Array.from({ length: yTicks + 1 }, (_, idx) => {
    const val = minValue + (rangeY * idx) / yTicks;
    return Number(val.toFixed(2));
  });

  const xTickYears = [2010, 2020, 2030, 2040, 2050];
  const activePoint = points[activeIndex] || points[points.length - 1];

  return (
    <figure className="trend-chart card">
      <div className="trend-chart__header">
        <div>
          <h3 className="trend-chart__title">{title}</h3>
          <p className="trend-chart__meta">{yAxisLabel}</p>
        </div>
        <div className="trend-chart__readout" aria-live="polite">
          <span className="trend-chart__year">{activePoint.year}</span>
          <strong className="trend-chart__val">
            {activePoint.value} {unitLabel}
          </strong>
        </div>
      </div>

      <div className="trend-chart__svg-wrap">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="trend-chart__svg"
          role="img"
          aria-label={`${title}: ${series[0].year} (${series[0].value} ${unitLabel}) to ${series[series.length - 1].year} (${series[series.length - 1].value} ${unitLabel})`}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {yTickValues.map((val) => {
            const y = getY(val);
            return (
              <g key={val}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  className="trend-chart__gridline"
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="trend-chart__axis-label"
                >
                  {val.toFixed(1)}
                </text>
              </g>
            );
          })}

          {xTickYears.map((yr) => {
            const x = getX(yr);
            return (
              <text
                key={yr}
                x={x}
                y={height - 14}
                textAnchor="middle"
                className="trend-chart__axis-label"
              >
                {yr}
              </text>
            );
          })}

          <path d={areaPath} fill={`url(#${gradientId})`} />
          <path d={linePath} className="trend-chart__line" />

          <line
            x1={activePoint.x}
            y1={padTop}
            x2={activePoint.x}
            y2={padTop + plotH}
            className="trend-chart__guide"
          />

          {points.map((pt, idx) => {
            const isActive = idx === activeIndex;
            return (
              <g key={pt.year}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isActive ? 7 : 4.5}
                  className={`trend-chart__dot ${isActive ? 'is-active' : ''}`}
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={16}
                  fill="transparent"
                  className="trend-chart__hit"
                  tabIndex={0}
                  role="button"
                  aria-label={`${pt.year}: ${pt.value} ${unitLabel}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                />
              </g>
            );
          })}
        </svg>
      </div>

      <figcaption className="trend-chart__caption">{sourceLabel}</figcaption>
    </figure>
  );
}
