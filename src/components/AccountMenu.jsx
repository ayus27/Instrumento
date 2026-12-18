import { Link, useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth-client";

export function AccountMenu() {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();

  if (loading) return <span className="label-mono">…</span>;

  if (!user) {
    return (
      <div className="flex items-center gap-2 sm:gap-3">
        <Link to="/login" className="whitespace-nowrap text-sm hover:underline underline-offset-4">
          Log in
        </Link>
        <Link
          to="/signup"
          className="pill bg-lime text-[color:var(--on-lime)] whitespace-nowrap px-3 py-1.5 text-sm font-medium sm:px-5"
        >
          Sign up
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <span className="label-mono hidden max-w-28 truncate sm:inline" style={{ color: "var(--signal)" }}>
        {user.name}
      </span>
      <button
        type="button"
        className="label-mono min-h-11 whitespace-nowrap transition-colors hover:text-foreground"
        onClick={async () => {
          await signOut();
          navigate({ to: "/" });
        }}
      >
        Log out
      </button>
    </div>
  );
}
