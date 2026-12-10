import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ROUTES } from '@/config/navigation';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Page Not Found');

  return (
    <div className="container flex min-h-[60vh] items-center justify-center py-12">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <p className="text-xs font-semibold uppercase tracking-widest text-coral-600">
            404 &middot; Route Not Found
          </p>
          <CardTitle className="text-2xl">We could not find that page</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            The requested route is not part of the Phase 0 foundation. Return to the
            overview page to continue.
          </p>
          <Button asChild>
            <Link to={ROUTES.HOME}>
              <ArrowLeft className="h-4 w-4" />
              Return to Overview
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
