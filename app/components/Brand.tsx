import Link from "next/link";

export function Brand({
  variant = "primary",
}: {
  variant?: "primary" | "light";
}) {
  return (
    <Link className="brand" href="/" aria-label="FEITELI home">
      <img
        className="brand-logo"
        src={
          variant === "light"
            ? "/brand/feiteli-logo-light.svg"
            : "/brand/feiteli-logo.svg"
        }
        alt="FEITELI"
        width="600"
        height="128"
      />
    </Link>
  );
}
