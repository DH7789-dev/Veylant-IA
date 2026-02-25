import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center h-64 text-center">
      <p className="text-6xl font-bold text-muted-foreground">404</p>
      <p className="text-lg font-semibold mt-4">Page introuvable</p>
      <p className="text-sm text-muted-foreground mt-1">
        La page que vous cherchez n&apos;existe pas.
      </p>
      <Button asChild className="mt-6">
        <Link to="/dashboard">Retour au dashboard</Link>
      </Button>
    </div>
  );
}
