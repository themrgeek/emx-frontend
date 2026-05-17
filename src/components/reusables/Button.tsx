type ButtonProps = {
  text: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

const Button = ({
  text,
  type = "button",
  disabled = false,
  onClick,
}: ButtonProps) => {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className="min-h-11 w-full cursor-pointer rounded-lg bg-[var(--color-accent)] px-4 py-3 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[var(--color-accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
    >
      {text}
    </button>
  );
};

export default Button;
