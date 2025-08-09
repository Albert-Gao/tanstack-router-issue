import { Button } from "@/components/button";
import { createFileRoute, useRouter } from "@tanstack/react-router";

export const Route = createFileRoute("/app/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  const router = useRouter();

  return (
    <div className="p-6">
      <span>Dashboard</span>
      <Button
        onClick={() => {
          router.navigate({ to: "/app/list/new" });
        }}
      >
        Go to -Add Item-
      </Button>

      <Button
        onClick={() => {
          router.navigate({ to: "/app/list" });
        }}
      >
        Go To -List-
      </Button>
    </div>
  );
}
