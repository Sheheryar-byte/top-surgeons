export default function EyeHero({ doctorCount = 9 }) {
  return (
    <div className="eye">
      <svg
        className="iris-svg"
        viewBox="0 0 600 600"
        role="img"
        aria-label="PMDC-verified specialist eye surgeon examining a patient with advanced ophthalmic laser diagnostic equipment in Pakistan"
      >
        <defs>
          <radialGradient id="irisGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" />
            <stop offset="22%" stopColor="#02040a" />
            <stop offset="29%" stopColor="#ffc48a" />
            <stop offset="46%" stopColor="#46d9ff" />
            <stop offset="68%" stopColor="#0a2540" />
            <stop offset="86%" stopColor="#050811" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#050811" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="irisHalo" cx="50%" cy="50%" r="50%">
            <stop offset="55%" stopColor="#46d9ff" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#050811" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="300" cy="300" r="290" fill="url(#irisHalo)" />
        <circle cx="300" cy="300" r="225" fill="url(#irisGlow)" />
        <circle cx="300" cy="300" r="225" fill="none" stroke="#46d9ff" strokeOpacity="0.35" strokeWidth="1.5" />
        <circle cx="300" cy="300" r="145" fill="none" stroke="#ffc48a" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 8" />
        <circle cx="300" cy="300" r="68" fill="#000000" />
        <circle cx="272" cy="272" r="16" fill="#ffffff" fillOpacity="0.65" />
        <circle cx="332" cy="328" r="6" fill="#46d9ff" fillOpacity="0.5" />
      </svg>
      <div className="stat one">
        <b>{doctorCount}</b>surgeons profiled in this guide
      </div>
      <div className="stat two">
        <b>5</b>cities: Rawalpindi, Islamabad, Lahore, Karachi and Peshawar
      </div>
    </div>
  );
}
