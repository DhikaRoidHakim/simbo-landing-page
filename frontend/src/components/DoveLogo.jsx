export const DoveLogo = ({ size = 40, className = "" }) => (
  <div
    className={`rounded-full bg-white flex items-center justify-center shadow-md ${className}`}
    style={{ width: size, height: size }}
  >
    <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 48 48" fill="none">
      <path
        d="M10 26c0-9 7-16 16-16 2 0 4 .4 5.8 1.1L26 17l9-3.5c3 2.9 4.9 7 4.9 11.5 0 9-7.3 16-16 16-7.6 0-14-5.4-13.9-15Z"
        fill="#1d4e6b"
      />
      <path d="M31.8 11.1 40 7l-5 6.5c-1-.9-2-1.7-3.2-2.4Z" fill="#a89a83" />
      <path
        d="M24 14c5 0 9 4 9 9 0 3-1.4 5.6-3.6 7.2L26 27l-6 6c-3-1.6-5-4.8-5-8.5C15 18.5 19 14 24 14Z"
        fill="#fff"
      />
      <path d="m20 33 6-6 2 4.5L23 36c-1-.8-2.1-1.8-3-3Z" fill="#8bc34a" />
      <circle cx="27.5" cy="19.5" r="1.1" fill="#1d4e6b" />
    </svg>
  </div>
);
