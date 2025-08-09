import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/app/list/new")({
  component: NewItem,
});

function NewItem() {
  return <div>Hello /app/list/new!</div>;
}
