export function ClinicMark() {
  return (
    <span className="clinic-mark" aria-hidden="true">
      <svg viewBox="0 0 32 32" width="25" height="25" fill="none">
        <path
          d="M16 4.5v23M4.5 16h23"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="4"
        />
        <circle cx="16" cy="16" r="13.5" stroke="currentColor" strokeOpacity=".2" />
      </svg>
    </span>
  );
}