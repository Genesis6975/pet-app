'use client';

import Link from 'next/link';
import { ArrowLeft, Trash2, Clock, CheckCircle, XCircle } from 'lucide-react';
import { usePawPal } from '@/app/context/PawPalContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function ApplicationsPage() {
  const { applications, removeApplication } = usePawPal();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle size={20} className="text-green-600" />;
      case 'rejected':
        return <XCircle size={20} className="text-red-600" />;
      default:
        return <Clock size={20} className="text-yellow-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, { bg: string; text: string; label: string }> = {
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Pending' },
      approved: { bg: 'bg-green-100', text: 'text-green-800', label: 'Approved' },
      rejected: { bg: 'bg-red-100', text: 'text-red-800', label: 'Rejected' },
    };
    const style = styles[status] || styles.pending;
    return (
      <span className={`${style.bg} ${style.text} px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2`}>
        {getStatusIcon(status)}
        {style.label}
      </span>
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors mb-6 font-semibold"
        >
          <ArrowLeft size={20} />
          Back to Browse
        </Link>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Your Applications</h1>
          <p className="text-muted-foreground">
            Track the status of your adoption applications below.
          </p>
        </div>

        {/* Applications List or Empty State */}
        {applications.length === 0 ? (
          <div className="text-center py-12 bg-secondary rounded-lg">
            <h2 className="text-2xl font-semibold text-foreground mb-2">No Applications Yet</h2>
            <p className="text-muted-foreground mb-6">
              Visit a pet&apos;s profile and submit an application to get started.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-accent transition-colors font-semibold"
            >
              Browse Pets
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((app) => (
              <div key={app.id} className="bg-white border border-border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      Application for {app.petName}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Submitted on {new Date(app.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    {getStatusBadge(app.status)}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4 pb-4 border-b border-border">
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="font-semibold text-foreground">{app.userName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-semibold text-foreground">
                      <a href={`mailto:${app.userEmail}`} className="text-primary hover:underline">
                        {app.userEmail}
                      </a>
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-semibold text-foreground">
                      <a href={`tel:${app.userPhone}`} className="text-primary hover:underline">
                        {app.userPhone}
                      </a>
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Application ID</p>
                    <p className="font-mono text-sm text-foreground">{app.id}</p>
                  </div>
                </div>

                {app.message && (
                  <div className="mb-4">
                    <p className="text-sm text-muted-foreground mb-2">Message</p>
                    <p className="bg-secondary p-3 rounded-lg text-foreground text-sm leading-relaxed">
                      {app.message}
                    </p>
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => removeApplication(app.id)}
                    className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-semibold"
                  >
                    <Trash2 size={18} />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
