import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-8 pb-6 text-center">
          <span className="material-icons text-6xl text-muted-foreground mb-4 block">
            error_outline
          </span>
          <h1 className="text-3xl font-medium text-foreground mb-2">404 Page Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link href="/">
            <Button data-testid="button-back-home">
              <span className="material-icons text-lg mr-2">home</span>
              Back to Home
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
