export default function DogIcon() {
  return (
    <svg
      width="120"
      height="120"
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-[#8B4513]"
    >
      {/* Dog head outline */}
      <path
        d="M60 25 C45 25, 30 35, 30 50 C30 65, 45 75, 60 75 C75 75, 90 65, 90 50 C90 35, 75 25, 60 25 Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* Left ear */}
      <path
        d="M35 35 C30 25, 20 25, 18 35"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* Right ear */}
      <path
        d="M85 35 C90 25, 100 25, 102 35"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* Nose */}
      <circle cx="60" cy="52" r="3" fill="currentColor" />
    </svg>
  );
}