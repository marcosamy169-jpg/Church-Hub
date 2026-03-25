import { Link } from "wouter";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] w-full flex items-center justify-center bg-background">
      <div className="text-center bg-card p-12 rounded-3xl border border-border shadow-xl max-w-md">
        <AlertCircle className="h-16 w-16 text-primary mx-auto mb-6" />
        <h1 className="text-4xl font-serif font-bold text-foreground mb-4">404</h1>
        <p className="text-lg text-muted-foreground mb-8">
          The page you are looking for has been moved or does not exist.
        </p>
        <Link 
          href="/" 
          className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary text-secondary font-bold hover:bg-yellow-500 transition-colors"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}
