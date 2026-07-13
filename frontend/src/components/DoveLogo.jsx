export const DoveLogo = ({ size = 40, className = "" }) => (
  <div
    className={`rounded-full bg-white flex items-center justify-center shadow-md overflow-hidden ${className}`}
    style={{ width: size, height: size }}
  >
    <img
      src="https://customer-assets.emergentagent.com/job_balance-journey-10/artifacts/ifhld0y0_logo_polos.png"
      alt="Logo Simbo"
      className="rounded-full object-contain"
      style={{ width: size * 0.86, height: size * 0.86 }}
    />
  </div>
);
