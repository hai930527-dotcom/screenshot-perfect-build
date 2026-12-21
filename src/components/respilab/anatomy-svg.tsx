import { organs } from "@/data/organs";
export function AnatomySvg({
  selected,
  onSelect,
  inspiration,
  simulation = false,
}: {
  selected: number;
  onSelect: (index: number) => void;
  inspiration?: boolean;
  simulation?: boolean;
}) {
  const active = (i: number) => (!simulation && selected === i ? "organ active-organ" : "organ");
  return (
    <svg
      viewBox="0 0 600 535"
      className={`anatomy-svg ${simulation ? "sim-diagram" : ""} ${inspiration ? "inhaling" : ""}`}
      aria-label="Ilustrasi interaktif sistem pernapasan manusia"
    >
      <defs>
        <linearGradient id="lung-fill" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="var(--lung-light)" />
          <stop offset="1" stopColor="var(--lung)" />
        </linearGradient>
        <linearGradient id="body-fill">
          <stop stopColor="var(--body-light)" />
          <stop offset="1" stopColor="var(--body)" />
        </linearGradient>
        <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".7" fill="var(--border)" />
        </pattern>
      </defs>
      <rect width="600" height="535" fill="url(#grid)" />
      <g className="body-outline">
        <path
          d="M252 48 Q248 24 278 18 Q323 7 337 45 L340 86 Q338 114 324 137 L324 196 Q340 214 377 219 Q421 227 442 266 L478 436 Q483 461 459 469 L448 421 L447 508 L153 508 L153 420 L141 469 Q119 461 125 437 L160 268 Q173 231 218 219 Q261 210 273 195 L273 142 L255 123 L243 101 L252 88Z"
          fill="url(#body-fill)"
          stroke="var(--body-line)"
          strokeWidth="1.7"
        />
        <path
          d="M253 69 L245 84 L250 91 L267 92 M256 102 Q270 106 279 101 M278 20 Q257 41 264 62"
          fill="none"
          stroke="var(--body-line)"
          strokeWidth="1.5"
        />
      </g>
      <g className="lungs" style={{ transformOrigin: "300px 330px" }}>
        <path
          d="M279 259 C257 231 226 243 203 270 C177 302 170 350 174 409 Q179 438 224 440 L274 420 Q289 401 285 365Z"
          fill="url(#lung-fill)"
          stroke="var(--lung-line)"
          strokeWidth="2"
        />
        <path
          d="M318 256 C347 229 376 250 398 282 Q429 329 423 408 Q419 439 378 439 L330 423 Q311 412 314 384 Q338 370 315 347Z"
          fill="url(#lung-fill)"
          stroke="var(--lung-line)"
          strokeWidth="2"
        />
        <path
          d="M175 368 Q227 378 283 342 M317 335 Q364 368 423 372 M332 412 Q372 400 422 398"
          fill="none"
          stroke="var(--lung-line)"
          opacity=".5"
        />
        <g className={active(4)} onClick={() => onSelect(4)}>
          <path
            d="M298 273 L267 311 L230 326 M298 273 L331 309 L370 329"
            fill="none"
            stroke="var(--airway)"
            strokeWidth="14"
            strokeLinecap="round"
          />
        </g>
        <g
          className={active(5)}
          onClick={() => onSelect(5)}
          fill="none"
          stroke="var(--airway)"
          strokeWidth="5"
          strokeLinecap="round"
        >
          <path d="M268 310 L254 350 L235 390 M255 347 L218 355 L203 379 M230 326 L213 309 M331 309 L347 348 L374 385 M347 348 L385 355 L401 383 M369 329 L385 307 M235 390 L212 411 M235 389 L251 412 M374 385 L359 412 M374 385 L395 411" />
          <path
            d="M254 350 L276 382 M347 348 L326 382 M218 355 L203 341 M385 355 L400 340"
            strokeWidth="3"
          />
        </g>
      </g>
      <g className={active(0)} onClick={() => onSelect(0)}>
        <path
          d="M252 76 Q269 67 283 79 L282 93 L250 91Z"
          fill="var(--nose)"
          stroke="var(--nose-line)"
          strokeWidth="2"
        />
        <path d="M254 83 Q266 78 278 85" fill="none" stroke="var(--nose-line)" strokeWidth="2" />
      </g>
      <g className={active(1)} onClick={() => onSelect(1)}>
        <path
          d="M285 80 Q306 79 306 100 L303 144 L291 146 L291 104 L280 95Z"
          fill="var(--throat)"
          stroke="var(--throat-line)"
          strokeWidth="2"
        />
      </g>
      <g className={active(2)} onClick={() => onSelect(2)}>
        <path
          d="M287 147 L310 147 L306 179 L290 179Z"
          fill="var(--larynx)"
          stroke="var(--airway)"
          strokeWidth="2"
        />
        <path d="M286 158 L310 158 M290 167 L307 167" stroke="var(--airway)" strokeWidth="2" />
      </g>
      <g className={active(3)} onClick={() => onSelect(3)}>
        <rect
          x="289"
          y="178"
          width="19"
          height="99"
          rx="7"
          fill="var(--airway-light)"
          stroke="var(--airway)"
          strokeWidth="2"
        />
        {Array.from({ length: 11 }, (_, i) => (
          <path
            key={i}
            d={`M290 ${184 + i * 8} L307 ${184 + i * 8}`}
            stroke="var(--airway)"
            strokeWidth="2"
          />
        ))}
      </g>
      <g className={active(6)} onClick={() => onSelect(6)}>
        <path d="M222 391 L210 402" stroke="var(--airway)" strokeWidth="3" />
        {[
          [205, 396],
          [213, 402],
          [202, 406],
          [210, 413],
          [218, 410],
          [198, 414],
        ].map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="5.5"
            fill="var(--alveolus)"
            stroke="var(--alveolus-line)"
            strokeWidth="1.5"
          />
        ))}
      </g>
      <g className={`${active(7)} diaphragm`} onClick={() => onSelect(7)}>
        <path
          d="M171 459 Q298 411 426 459 L426 477 Q298 438 171 477Z"
          fill="var(--diaphragm)"
          stroke="var(--diaphragm-line)"
          strokeWidth="2"
        />
      </g>
      {simulation && (
        <>
          <g className="ribs" fill="none" stroke="var(--body-line)" strokeWidth="2" opacity=".5">
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M180 ${283 + i * 35} Q300 ${335 + i * 35} 421 ${283 + i * 35}`} />
            ))}
          </g>
          <g className={`air-particles ${inspiration ? "entering" : "exiting"}`}>
            {[0, 1, 2, 3, 4].map((i) => (
              <circle
                key={i}
                cx="299"
                cy="220"
                r="4"
                style={{ animationDelay: `${i * 0.35}s` }}
                fill={inspiration ? "var(--primary)" : "var(--warm)"}
              />
            ))}
          </g>
        </>
      )}
      {!simulation &&
        organs.map((o, i) => {
          const left = [0, 2, 4, 6].includes(i);
          const labelY = [81, 119, 166, 230, 303, 365, 410, 478][i] ?? 0;
          const endX = left ? 116 : 485;
          return (
            <g
              key={o.name}
              role="button"
              tabIndex={0}
              aria-label={`Pilih ${o.name}`}
              aria-pressed={selected === i}
              onClick={() => onSelect(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(i);
                }
              }}
              className={`svg-label ${selected === i ? "selected" : ""}`}
            >
              <path
                d={`M${o.x} ${o.y} L${left ? o.x - 27 : o.x + 28} ${labelY} L${endX} ${labelY}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
              <circle
                cx={o.x}
                cy={o.y}
                r="4"
                fill="var(--card)"
                stroke="currentColor"
                strokeWidth="2"
              />
              <rect
                x={left ? 18 : 485}
                y={labelY - 15}
                width="98"
                height="30"
                rx="7"
                fill={selected === i ? "var(--primary-soft)" : "var(--card)"}
                stroke={selected === i ? "var(--primary)" : "var(--border)"}
              />
              <text
                x={left ? 67 : 534}
                y={labelY + 4}
                textAnchor="middle"
                fontSize="11"
                fontWeight={selected === i ? 650 : 500}
                fill="currentColor"
              >
                {o.name}
              </text>
            </g>
          );
        })}
    </svg>
  );
}
