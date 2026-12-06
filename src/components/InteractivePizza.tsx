import React, { useId, useState } from 'react';
import type { PizzaFlavor } from '../types/game';

interface InteractivePizzaProps {
  /** Number of equal slices, or null if uncut whole pizza */
  slices: number | null;
  /** Indices (0..slices-1) of currently selected slices */
  selectedIndices: number[];
  /** Callback when a slice is tapped/clicked */
  onToggleSlice?: (index: number) => void;
  flavor?: PizzaFlavor;
  readOnly?: boolean;
  /** Optional custom highlight mode per slice index (used in Stage 4 visual explanation) */
  sliceRoleMap?: Record<number, 'primary' | 'secondary'>;
  /** Optional overlay denominator dashed lines (used in Stage 3 equivalent fraction explanation) */
  overlayDenominator?: number;
  /** Show numbered badges on selected slices (1, 2, 3...) */
  showSelectionNumbers?: boolean;
  /** Size class for the SVG container */
  sizeClassName?: string;
}

const CX = 200;
const CY = 200;
const OUTER_R = 166;
const SAUCE_R = 144;
const CHEESE_R = 136;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function createWedgePath(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`;
}

function renderToppingsForSlice(
  flavor: PizzaFlavor,
  slices: number,
  startAngle: number,
  endAngle: number,
  sliceIdx: number
) {
  const midAngle = (startAngle + endAngle) / 2;
  const span = endAngle - startAngle;
  const elements: React.ReactNode[] = [];

  const outerOffset = span > 55 ? span * 0.24 : span > 36 ? span * 0.16 : 0;
  const innerPos = polarToCartesian(CX, CY, 56, midAngle);
  const midPos = polarToCartesian(CX, CY, 96, midAngle);
  const sideA = polarToCartesian(CX, CY, 102, midAngle - outerOffset);
  const sideB = polarToCartesian(CX, CY, 102, midAngle + outerOffset);
  const leafPos = polarToCartesian(CX, CY, 74, midAngle + (span > 45 ? span * 0.12 : 0));

  if (flavor === 'pepperoni') {
    const rMain = slices >= 10 ? 10 : slices >= 8 ? 12 : 14.5;
    elements.push(
      <circle key={`p1-${sliceIdx}`} cx={midPos.x} cy={midPos.y} r={rMain} fill="#C53030" stroke="#9B2C2C" strokeWidth="1.8" />
    );
    if (slices <= 8) {
      elements.push(
        <circle key={`p2-${sliceIdx}`} cx={innerPos.x} cy={innerPos.y} r={rMain * 0.82} fill="#DC2626" stroke="#9B2C2C" strokeWidth="1.5" />
      );
    }
    if (outerOffset > 0) {
      elements.push(
        <circle key={`p3-${sliceIdx}`} cx={sideA.x} cy={sideA.y} r={rMain * 0.88} fill="#DC2626" stroke="#9B2C2C" strokeWidth="1.5" />
      );
      elements.push(
        <ellipse
          key={`b-${sliceIdx}`}
          cx={sideB.x}
          cy={sideB.y}
          rx={9}
          ry={5}
          transform={`rotate(${midAngle + 25} ${sideB.x} ${sideB.y})`}
          fill="#2F855A"
          stroke="#22543D"
          strokeWidth="1.2"
        />
      );
    } else {
      elements.push(
        <ellipse
          key={`b2-${sliceIdx}`}
          cx={leafPos.x}
          cy={leafPos.y}
          rx={6.5}
          ry={3.8}
          transform={`rotate(${midAngle} ${leafPos.x} ${leafPos.y})`}
          fill="#2F855A"
        />
      );
    }
  } else if (flavor === 'cheese') {
    const cornR = slices >= 10 ? 4.2 : 5.5;
    const spots =
      outerOffset > 0
        ? [innerPos, midPos, sideA, sideB, leafPos]
        : [innerPos, midPos, polarToCartesian(CX, CY, 118, midAngle)];
    spots.forEach((pt, i) => {
      elements.push(
        <circle
          key={`corn-${sliceIdx}-${i}`}
          cx={pt.x}
          cy={pt.y}
          r={cornR}
          fill={i % 2 === 0 ? '#F59E0B' : '#FBBF24'}
          stroke="#B45309"
          strokeWidth="1.1"
        />
      );
    });
    if (slices <= 8) {
      const herb = polarToCartesian(CX, CY, 80, midAngle - (outerOffset ? outerOffset * 0.5 : 0));
      elements.push(
        <ellipse
          key={`herb-${sliceIdx}`}
          cx={herb.x}
          cy={herb.y}
          rx={7}
          ry={3.6}
          transform={`rotate(${midAngle + 35} ${herb.x} ${herb.y})`}
          fill="#16A34A"
        />
      );
    }
  } else if (flavor === 'veggie') {
    const rOlive = slices >= 10 ? 6 : 8;
    elements.push(
      <g key={`ol-${sliceIdx}`}>
        <circle cx={midPos.x} cy={midPos.y} r={rOlive} fill="#1E293B" />
        <circle cx={midPos.x} cy={midPos.y} r={rOlive * 0.42} fill="#FDE68A" />
      </g>
    );
    if (outerOffset > 0) {
      elements.push(
        <rect
          key={`pepA-${sliceIdx}`}
          x={sideA.x - 8}
          y={sideA.y - 4}
          width={16}
          height={8}
          rx={4}
          transform={`rotate(${midAngle - 20} ${sideA.x} ${sideA.y})`}
          fill="#16A34A"
          stroke="#14532D"
          strokeWidth="1.2"
        />
      );
      elements.push(
        <rect
          key={`pepB-${sliceIdx}`}
          x={sideB.x - 7}
          y={sideB.y - 4}
          width={14}
          height={8}
          rx={4}
          transform={`rotate(${midAngle + 40} ${sideB.x} ${sideB.y})`}
          fill="#EF4444"
          stroke="#991B1B"
          strokeWidth="1.2"
        />
      );
    }
    if (slices <= 8) {
      elements.push(
        <circle key={`mush-${sliceIdx}`} cx={innerPos.x} cy={innerPos.y} r={7.5} fill="#E7E5E4" stroke="#78716C" strokeWidth="1.4" />
      );
    }
  } else {
    const sz = slices >= 10 ? 9 : 12;
    elements.push(
      <polygon
        key={`pine1-${sliceIdx}`}
        points={`${midPos.x},${midPos.y - sz} ${midPos.x + sz * 0.85},${midPos.y + sz * 0.65} ${midPos.x - sz * 0.85},${midPos.y + sz * 0.65}`}
        transform={`rotate(${midAngle} ${midPos.x} ${midPos.y})`}
        fill="#FACC15"
        stroke="#CA8A04"
        strokeWidth="1.5"
      />
    );
    if (outerOffset > 0) {
      elements.push(
        <rect
          key={`hamA-${sliceIdx}`}
          x={sideA.x - 7}
          y={sideA.y - 5.5}
          width={14}
          height={11}
          rx={3}
          transform={`rotate(${midAngle + 15} ${sideA.x} ${sideA.y})`}
          fill="#FB7185"
          stroke="#BE123C"
          strokeWidth="1.3"
        />
      );
      elements.push(
        <rect
          key={`hamB-${sliceIdx}`}
          x={sideB.x - 6.5}
          y={sideB.y - 5}
          width={13}
          height={10}
          rx={3}
          transform={`rotate(${midAngle - 20} ${sideB.x} ${sideB.y})`}
          fill="#FB7185"
          stroke="#BE123C"
          strokeWidth="1.3"
        />
      );
    }
    if (slices <= 8) {
      elements.push(
        <circle key={`pine2-${sliceIdx}`} cx={innerPos.x} cy={innerPos.y} r={6.5} fill="#FDE047" stroke="#CA8A04" strokeWidth="1.3" />
      );
    }
  }

  return elements;
}

export const InteractivePizza: React.FC<InteractivePizzaProps> = ({
  slices,
  selectedIndices,
  onToggleSlice,
  flavor = 'pepperoni',
  readOnly = false,
  sliceRoleMap,
  overlayDenominator,
  showSelectionNumbers = true,
  sizeClassName = 'w-full max-w-[360px]',
}) => {
  const filterId = useId().replace(/:/g, '');
  const [keyboardFocusedIdx, setKeyboardFocusedIdx] = useState<number | null>(null);

  const selectedSet = new Set(selectedIndices);
  const hasAnySelection = selectedIndices.length > 0;

  const selectionOrderMap = new Map<number, number>();
  [...selectedIndices]
    .sort((a, b) => a - b)
    .forEach((sliceIdx, orderIdx) => {
      selectionOrderMap.set(sliceIdx, orderIdx + 1);
    });

  // Render unselected slices first, then selected slices on top so lifted glowing wedges never clip behind neighbors
  const renderOrder = slices
    ? [
        ...Array.from({ length: slices }, (_, i) => i).filter((i) => !selectedSet.has(i)),
        ...Array.from({ length: slices }, (_, i) => i).filter((i) => selectedSet.has(i)),
      ]
    : [];

  return (
    <div className={`relative mx-auto select-none ${sizeClassName}`}>
      <svg
        viewBox="-14 -14 428 428"
        className="w-full h-full overflow-visible"
        role="img"
        aria-label={
          slices
            ? `${slices}조각으로 나눈 피자, ${selectedIndices.length}조각 선택됨`
            : '아직 자르지 않은 통 피자'
        }
      >
        <defs>
          {/* Wedge-shaped warm golden glow + soft lifted elevation shadow */}
          <filter id={`slice-glow-${filterId}`} x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="7" stdDeviation="6" floodColor="#B45309" floodOpacity="0.34" />
            <feDropShadow dx="0" dy="0" stdDeviation="5.5" floodColor="#FBBF24" floodOpacity="0.95" />
          </filter>
        </defs>

        {/* Wooden Pizza Board */}
        <circle cx={CX} cy={CY} r={186} fill="#E6C39A" stroke="#C59B6D" strokeWidth="5" />
        <circle cx={CX} cy={CY} r={176} fill="#F1D5B1" stroke="#D7AE80" strokeWidth="2" strokeDasharray="8 6" />

        {slices === null ? (
          /* Whole Uncut Pizza */
          <g>
            <circle cx={CX} cy={CY} r={OUTER_R} fill="#E59A4B" stroke="#B76E28" strokeWidth="4" />
            <circle cx={CX} cy={CY} r={SAUCE_R} fill="#DC3B2E" />
            <circle cx={CX} cy={CY} r={CHEESE_R} fill="#FDE68A" />
            {[0, 60, 120, 180, 240, 300].map((angle, i) =>
              renderToppingsForSlice(flavor, 6, angle, angle + 60, i)
            )}
            <circle
              cx={CX}
              cy={CY}
              r={48}
              fill="rgba(255,255,255,0.92)"
              stroke="#EA580C"
              strokeWidth="3"
              strokeDasharray="6 4"
            />
            <text
              x={CX}
              y={CY - 5}
              textAnchor="middle"
              className="fill-orange-700 font-display text-[17px] font-bold"
            >
              몇 조각으로
            </text>
            <text
              x={CX}
              y={CY + 17}
              textAnchor="middle"
              className="fill-orange-700 font-display text-[17px] font-bold"
            >
              나눌까요?
            </text>
          </g>
        ) : (
          /* Cut Interactive Slices */
          <g>
            {renderOrder.map((idx) => {
              const step = 360 / slices;
              const startAngle = idx * step;
              const endAngle = (idx + 1) * step;
              const midAngle = (startAngle + endAngle) / 2;
              const isSelected = selectedSet.has(idx);
              const isKeyboardFocused = keyboardFocusedIdx === idx;
              const role = sliceRoleMap?.[idx];

              // Lift & pop outward smoothly along wedge bisector (compositor-only transform)
              const popDist = isSelected ? (readOnly ? 9 : 15) : 0;
              const rad = ((midAngle - 90) * Math.PI) / 180;
              const dx = popDist * Math.cos(rad);
              const dy = popDist * Math.sin(rad) - (isSelected && !readOnly ? 4 : 0);
              const scale = isSelected ? (readOnly ? 1.02 : 1.045) : 1;

              const crustPath = createWedgePath(CX, CY, OUTER_R, startAngle, endAngle);
              const saucePath = createWedgePath(CX, CY, SAUCE_R, startAngle, endAngle);
              const cheesePath = createWedgePath(CX, CY, CHEESE_R, startAngle, endAngle);

              const badgePos = polarToCartesian(CX, CY, slices >= 10 ? 124 : 112, midAngle);
              const badgeNum = selectionOrderMap.get(idx);

              const cheeseFill =
                role === 'primary'
                  ? '#FCA5A5'
                  : role === 'secondary'
                    ? '#FDE047'
                    : isSelected
                      ? '#FEF08A'
                      : '#FDE68A';

              const strokeColor =
                role === 'primary'
                  ? '#DC2626'
                  : role === 'secondary'
                    ? '#D97706'
                    : isSelected
                      ? '#F59E0B'
                      : '#92400E';

              const strokeW = isSelected ? 4.5 : 2.5;
              const sliceOpacity = !isSelected && hasAnySelection ? (readOnly ? 0.42 : 0.62) : 1;

              return (
                <g
                  key={`slice-${slices}-${idx}`}
                  onClick={() => {
                    if (!readOnly && onToggleSlice) {
                      setKeyboardFocusedIdx(null);
                      onToggleSlice(idx);
                    }
                  }}
                  onFocus={(e) => {
                    // Only show wedge focus ring on keyboard navigation, never a rectangular box on tap/click
                    if (e.target.matches(':focus-visible')) {
                      setKeyboardFocusedIdx(idx);
                    }
                  }}
                  onBlur={() => setKeyboardFocusedIdx((prev) => (prev === idx ? null : prev))}
                  style={{
                    transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${scale})`,
                    transformOrigin: `${CX}px ${CY}px`,
                    opacity: sliceOpacity,
                    outline: 'none',
                    transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1), opacity 180ms ease',
                  }}
                  filter={isSelected && !role ? `url(#slice-glow-${filterId})` : undefined}
                  className={`outline-none focus:outline-none ${readOnly ? '' : 'cursor-pointer'}`}
                  role={readOnly ? undefined : 'button'}
                  tabIndex={readOnly ? undefined : 0}
                  aria-pressed={readOnly ? undefined : isSelected}
                  aria-label={`${idx + 1}번째 조각 ${isSelected ? '담김' : '안 담김'}`}
                  onKeyDown={(e) => {
                    if (!readOnly && onToggleSlice && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      onToggleSlice(idx);
                    }
                  }}
                >
                  {/* Wedge-shaped outer golden luminous halo strictly following the slice contour */}
                  {isSelected && !role && (
                    <path
                      d={crustPath}
                      fill="none"
                      stroke="#FEF08A"
                      strokeWidth="9"
                      strokeLinejoin="round"
                      opacity="0.92"
                    />
                  )}

                  {/* Crust wedge */}
                  <path d={crustPath} fill="#E59A4B" stroke={strokeColor} strokeWidth={strokeW} strokeLinejoin="round" />
                  {/* Tomato sauce wedge */}
                  <path d={saucePath} fill={role === 'primary' ? '#EF4444' : role === 'secondary' ? '#F59E0B' : '#DC3B2E'} />
                  {/* Cheese wedge */}
                  <path d={cheesePath} fill={cheeseFill} />

                  {/* Flavor toppings */}
                  {!role && renderToppingsForSlice(flavor, slices, startAngle, endAngle, idx)}

                  {/* Selected slice bright inner sheen */}
                  {isSelected && (
                    <path
                      d={crustPath}
                      fill={
                        role === 'primary'
                          ? 'rgba(220, 38, 38, 0.14)'
                          : role === 'secondary'
                            ? 'rgba(217, 119, 6, 0.16)'
                            : 'rgba(254, 240, 138, 0.22)'
                      }
                      stroke={strokeColor}
                      strokeWidth={strokeW}
                      strokeLinejoin="round"
                    />
                  )}

                  {/* Wedge-shaped keyboard accessibility focus contour (only on keyboard Tab, never square) */}
                  {isKeyboardFocused && (
                    <path
                      d={crustPath}
                      fill="none"
                      stroke="#0284C7"
                      strokeWidth="5"
                      strokeDasharray="8 5"
                      strokeLinejoin="round"
                    />
                  )}

                  {/* Selection Order Number Badge */}
                  {isSelected && showSelectionNumbers && badgeNum !== undefined && (
                    <g>
                      <circle
                        cx={badgePos.x}
                        cy={badgePos.y}
                        r={slices >= 10 ? 13 : 16}
                        fill={
                          role === 'primary'
                            ? '#DC2626'
                            : role === 'secondary'
                              ? '#D97706'
                              : '#EA580C'
                        }
                        stroke="#FFFFFF"
                        strokeWidth="2.8"
                      />
                      <text
                        x={badgePos.x}
                        y={badgePos.y + (slices >= 10 ? 5 : 6)}
                        textAnchor="middle"
                        className={`fill-white font-display font-bold tabular-nums ${
                          slices >= 10 ? 'text-[14px]' : 'text-[18px]'
                        }`}
                      >
                        {badgeNum}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Optional dashed reference lines for Stage 3 equivalent fraction visual proof */}
            {overlayDenominator && overlayDenominator > 1 && (
              <g pointerEvents="none">
                {Array.from({ length: overlayDenominator }, (_, idx) => {
                  const angle = (360 / overlayDenominator) * idx;
                  const edge = polarToCartesian(CX, CY, OUTER_R + 10, angle);
                  return (
                    <line
                      key={`ref-line-${idx}`}
                      x1={CX}
                      y1={CY}
                      x2={edge.x}
                      y2={edge.y}
                      stroke="#0284C7"
                      strokeWidth="4"
                      strokeDasharray="8 6"
                      strokeLinecap="round"
                    />
                  );
                })}
                <circle cx={CX} cy={CY} r={6} fill="#0284C7" />
              </g>
            )}
          </g>
        )}
      </svg>
    </div>
  );
};
