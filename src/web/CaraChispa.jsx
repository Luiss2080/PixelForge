/** Chispa, la mascota: una brasa con ojos. */
export function CaraChispa({ className = 'size-10' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M24 3c3 8 12 12 12 24a12 12 0 0 1-24 0c0-6 3-9 5-12 1 3 2 4 4 5-1-6 0-12 3-17Z" fill="#ff5a1f" />
      <path d="M24 17c2 5 7 8 7 14a7 7 0 0 1-14 0c0-4 3-6 4-9 1 2 2 3 3 3Z" fill="#ffb020" />
      <circle cx="20.5" cy="31" r="2" fill="#16110d" /><circle cx="27.5" cy="31" r="2" fill="#16110d" />
      <path d="M21 36c1.5 1.5 4.5 1.5 6 0" stroke="#16110d" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default CaraChispa;
