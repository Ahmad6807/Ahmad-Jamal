type LiveProjectButtonProps = {
  className?: string;
  label?: string;
  projectName?: string;
};

/**
 * The brief gives no destination URL for "Live Project", so this stays a
 * real <button> instead of a link to nowhere.
 */
export default function LiveProjectButton({
  className = '',
  label = 'Live Project',
  projectName,
}: LiveProjectButtonProps) {
  return (
    <button
      type="button"
      aria-label={projectName ? `${label} - ${projectName}` : label}
      className={`inline-flex shrink-0 items-center justify-center rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:px-10 sm:py-3.5 sm:text-base ${className}`}
    >
      {label}
    </button>
  );
}
