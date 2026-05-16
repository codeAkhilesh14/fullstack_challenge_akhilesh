import { Link } from "react-router-dom";
import { EmptyState } from "../components/ui/EmptyState.jsx";

export default function NotFoundPage() {
  return (
    <EmptyState
      title="Page not found"
      description="That route does not exist in this workspace."
      action={<Link to="/" className="btn-primary">Go home</Link>}
    />
  );
}
