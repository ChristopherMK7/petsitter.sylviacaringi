/**
 * Authored line illustration standing in for real photography of Sylvia
 * with pets in a home setting — no such photo exists yet (see PRODUCT.md
 * "Evidence on Hand"). Deliberately graphic, not photorealistic, so it
 * never reads as a fabricated photo.
 */
export function PetIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 480"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="240" cy="240" r="220" fill="#f1e7da" />
      <circle cx="240" cy="240" r="220" fill="none" stroke="#e6dccb" strokeWidth="1" />

      {/* home roofline, quiet backdrop motif */}
      <path
        d="M104 252 240 144 376 252"
        stroke="#e6dccb"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M136 242V366H344V242"
        stroke="#e6dccb"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* shared ground shadow */}
      <ellipse cx="240" cy="382" rx="118" ry="14" fill="#e6dccb" opacity="0.6" />

      {/* dog: warm terracota, floppy ears, sitting */}
      <g>
        <path d="M108 232q6-18 32-18t32 18l6 34q3 22-18 30-14 5-26 5t-26-5q-21-8-18-30Z" fill="#c05c3d" />
        <ellipse cx="176" cy="330" rx="66" ry="46" fill="#c05c3d" />
        <path
          d="M112 220q-20-10-24 10t14 30"
          fill="#c05c3d"
        />
        <path
          d="M168 218q20-12 25 8t-13 31"
          fill="#c05c3d"
        />
        <circle cx="128" cy="248" r="5.5" fill="#faf6f0" />
        <circle cx="152" cy="248" r="5.5" fill="#faf6f0" />
        <circle cx="128" cy="249.5" r="2.2" fill="#2c201c" />
        <circle cx="152" cy="249.5" r="2.2" fill="#2c201c" />
        <ellipse cx="140" cy="263" rx="6" ry="4.5" fill="#2c201c" />
        <path d="M134 268q6 5 12 0" stroke="#faf6f0" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M96 300q-14 8-10 22" stroke="#c05c3d" strokeWidth="9" strokeLinecap="round" fill="none" />
      </g>

      {/* cat: deeper terracota, pointed ears, tail curled toward the dog */}
      <g>
        <ellipse cx="318" cy="344" rx="58" ry="42" fill="#a8492e" />
        <circle cx="330" cy="276" r="40" fill="#a8492e" />
        <path d="M303 250 313 220 328 254Z" fill="#a8492e" />
        <path d="M338 254 354 222 361 252Z" fill="#a8492e" />
        <path d="M310 240 316 226 322 242Z" fill="#8a3c24" />
        <path d="M344 242 351 228 356 240Z" fill="#8a3c24" />
        <circle cx="319" cy="274" r="4.5" fill="#faf6f0" />
        <circle cx="341" cy="274" r="4.5" fill="#faf6f0" />
        <circle cx="319" cy="275" r="1.8" fill="#2c201c" />
        <circle cx="341" cy="275" r="1.8" fill="#2c201c" />
        <path d="M330 282 326 288 334 288Z" fill="#2c201c" />
        <path d="M322 291q8 6 16 0" stroke="#2c201c" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M296 268h-16M296 273h-18M296 278h-16" stroke="#8a3c24" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M364 268h16M364 273h18M364 278h16" stroke="#8a3c24" strokeWidth="1.4" strokeLinecap="round" />
        <path
          d="M366 330q26-2 30 18t-14 24"
          stroke="#a8492e"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* ambient paw prints, gently pulsing (paused under reduced-motion) */}
      <g fill="#c05c3d">
        <g
          transform="translate(82 372) scale(0.5)"
          className="origin-center animate-[paw-pop_3.2s_ease-in-out_infinite]"
          opacity="0.4"
        >
          <circle cx="11" cy="10" r="3" />
          <circle cx="21" cy="10" r="3" />
          <circle cx="6" cy="17" r="2.6" />
          <circle cx="26" cy="17" r="2.6" />
          <path d="M16 15.5c-5.2 0-9 3.7-9 8 0 3 2.4 4.3 4.9 4.3 2.1 0 3.1-1.6 4.1-1.6s2 1.6 4.1 1.6c2.5 0 4.9-1.3 4.9-4.3 0-4.3-3.8-8-9-8Z" />
        </g>
        <g
          transform="translate(372 112) scale(0.38) rotate(18)"
          className="origin-center animate-[paw-pop_3.2s_ease-in-out_infinite]"
          style={{ animationDelay: "0.6s" }}
          opacity="0.35"
        >
          <circle cx="11" cy="10" r="3" />
          <circle cx="21" cy="10" r="3" />
          <circle cx="6" cy="17" r="2.6" />
          <circle cx="26" cy="17" r="2.6" />
          <path d="M16 15.5c-5.2 0-9 3.7-9 8 0 3 2.4 4.3 4.9 4.3 2.1 0 3.1-1.6 4.1-1.6s2 1.6 4.1 1.6c2.5 0 4.9-1.3 4.9-4.3 0-4.3-3.8-8-9-8Z" />
        </g>
        <g
          transform="translate(58 140) scale(0.3) rotate(-12)"
          className="origin-center animate-[paw-pop_3.2s_ease-in-out_infinite]"
          style={{ animationDelay: "1.2s" }}
          opacity="0.3"
        >
          <circle cx="11" cy="10" r="3" />
          <circle cx="21" cy="10" r="3" />
          <circle cx="6" cy="17" r="2.6" />
          <circle cx="26" cy="17" r="2.6" />
          <path d="M16 15.5c-5.2 0-9 3.7-9 8 0 3 2.4 4.3 4.9 4.3 2.1 0 3.1-1.6 4.1-1.6s2 1.6 4.1 1.6c2.5 0 4.9-1.3 4.9-4.3 0-4.3-3.8-8-9-8Z" />
        </g>
      </g>
    </svg>
  );
}
