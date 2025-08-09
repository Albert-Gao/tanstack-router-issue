import { Button } from "@/components/button";
import { createFileRoute, useRouter } from "@tanstack/react-router";

export const Route = createFileRoute("/login")({
  validateSearch(search: Record<string, unknown>) {
    return {
      redirect:
        typeof search.redirect === "string" ? search.redirect : undefined,
    };
  },
  component: Login,
});

function Login() {
  const router = useRouter();

  return (
    <div>
      <h1>Login</h1>

      <Button
        onClick={() => {
          router.navigate({ from: "/login", to: "/app/dashboard" });
        }}
      >
        Go to -Dashboard-
      </Button>
    </div>
  );
}
