import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HelpCircle, ArrowLeft, Home } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SectionHeader from '../components/ui/SectionHeader';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <main className="min-h-[70vh] flex items-center justify-center py-16 px-4 bg-base-alabaster">
      <Card
        padding="md"
        className="w-full max-w-[440px] text-center border border-base-ink/10 shadow-lg flex flex-col items-center gap-6"
      >
        <div className="flex justify-center" aria-hidden="true">
          <div className="p-3 bg-surface-light border border-base-ink/5 rounded-full">
            <HelpCircle className="h-10 w-10 text-muted-ink stroke-[1.2]" />
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <span className="font-mono text-3xl font-bold text-base-ink tracking-wider">
            404
          </span>
          <SectionHeader
            title="Page Not Found"
            aligned="center"
            showDivider={false}
          />
          <p className="font-sans text-xs text-muted-ink leading-relaxed">
            The page you are looking for does not exist, has been moved, or is temporarily unavailable. Check the URL or navigate back.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 w-full mt-2 justify-center">
          <Button
            variant="secondary"
            size="md"
            onClick={() => navigate(-1)}
            leftIcon={<ArrowLeft className="h-4 w-4 stroke-[1.8]" />}
            className="w-full sm:w-auto font-semibold px-6"
          >
            Go Back
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={() => navigate('/')}
            leftIcon={<Home className="h-4 w-4 stroke-[1.8]" />}
            className="w-full sm:w-auto font-semibold px-6"
          >
            Back to Home
          </Button>
        </div>
      </Card>
    </main>
  );
}
