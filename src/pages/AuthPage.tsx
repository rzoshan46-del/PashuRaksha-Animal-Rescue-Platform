import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Database, Lock } from 'lucide-react';
import { StatusPill } from '@/components/common/StatusPill';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { isSupabaseConfigured } from '@/config/env';
import { PORTAL_SHORTCUTS } from '@/config/navigation';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { getSupabaseClient } from '@/services/supabase';
import type { UserRole } from '@/types/rescue';
import { isNonEmpty, isValidEmail } from '@/utils/validation';

export function AuthPage() {
  useDocumentTitle('Login & Register');

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('citizen');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const supabaseReady = isSupabaseConfigured() && getSupabaseClient() !== null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);

    if (mode === 'register' && !isNonEmpty(fullName, 2)) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!isValidEmail(email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setErrorMsg('Password must be at least 8 characters.');
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      setErrorMsg(
        'Authentication is not active yet: Supabase credentials (VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY) will be connected in Phase 2. No simulated login is performed.'
      );
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          setErrorMsg(error.message);
        } else {
          setStatusMsg('Signed in with Supabase Auth.');
        }
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName.trim(), role },
          },
        });
        if (error) {
          setErrorMsg(error.message);
        } else {
          setStatusMsg(
            'Registration request sent to Supabase Auth. Check your inbox if email confirmation is enabled.'
          );
        }
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="container space-y-6 py-8 sm:py-12">
      <PageHeader
        eyebrow="Account Access"
        title="Login or Create a PashuRaksha Account"
        description="Real authentication integrates with Supabase Auth in Phase 2. This page validates inputs cleanly and never creates fake user sessions."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <CardTitle>
                  {mode === 'login' ? 'Sign In' : 'Register Account'}
                </CardTitle>
                <div className="inline-flex rounded-lg border border-border bg-cream-100 p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setErrorMsg(null);
                      setStatusMsg(null);
                    }}
                    className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                      mode === 'login'
                        ? 'bg-forest-700 text-cream-50'
                        : 'text-forest-800 hover:bg-cream-200'
                    }`}
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('register');
                      setErrorMsg(null);
                      setStatusMsg(null);
                    }}
                    className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                      mode === 'register'
                        ? 'bg-forest-700 text-cream-50'
                        : 'text-forest-800 hover:bg-cream-200'
                    }`}
                  >
                    Register
                  </button>
                </div>
              </div>
              <CardDescription>
                {mode === 'login'
                  ? 'Sign in with your registered email and password.'
                  : 'Select your role to register as a citizen, volunteer, or shelter representative.'}
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {mode === 'register' ? (
                  <>
                    <div className="space-y-1.5">
                      <Label htmlFor="auth-name">Full Name *</Label>
                      <Input
                        id="auth-name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="auth-role">Account Role</Label>
                      <Select
                        id="auth-role"
                        value={role}
                        onChange={(e) => setRole(e.target.value as UserRole)}
                      >
                        <option value="citizen">Citizen (Report &amp; Adopt)</option>
                        <option value="volunteer">Volunteer Responder</option>
                        <option value="ngo">NGO / Shelter Organization</option>
                      </Select>
                    </div>
                  </>
                ) : null}

                <div className="space-y-1.5">
                  <Label htmlFor="auth-email">Email *</Label>
                  <Input
                    id="auth-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.in"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="auth-password">Password *</Label>
                  <Input
                    id="auth-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                  />
                </div>

                {errorMsg ? (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-coral-200 bg-coral-50 p-3 text-xs text-forest-900"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-coral-600" />
                    <span>{errorMsg}</span>
                  </div>
                ) : null}

                {statusMsg ? (
                  <div
                    role="status"
                    className="rounded-xl border border-forest-200 bg-forest-50 p-3 text-xs text-forest-900"
                  >
                    {statusMsg}
                  </div>
                ) : null}

                <Button type="submit" className="w-full" size="lg" disabled={submitting}>
                  <Lock className="h-4 w-4" />
                  {mode === 'login' ? 'Sign In' : 'Create Account'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4 lg:col-span-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-forest-700">
                  <Database className="h-5 w-5" />
                  <CardTitle className="text-base">Supabase Auth Status</CardTitle>
                </div>
                <StatusPill
                  configured={supabaseReady}
                  configuredLabel="Connected"
                  unconfiguredLabel="Phase 2 Pending"
                />
              </div>
              <CardDescription>
                {supabaseReady
                  ? 'Supabase environment variables are present and ready for authentication.'
                  : 'Supabase environment variables are not configured yet. Forms validate locally without faking authentication.'}
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Explore Role Portal UI Previews</CardTitle>
              <CardDescription>
                During Phase 1 UI/UX review, all four role portals are directly
                accessible for design and workflow inspection.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-2.5 sm:grid-cols-2">
              {PORTAL_SHORTCUTS.map((portal) => (
                <Link
                  key={portal.to}
                  to={portal.to}
                  className="rounded-xl border border-border bg-cream-50 p-3 text-xs transition-colors hover:border-forest-300 hover:bg-forest-50/50"
                >
                  <p className="font-semibold text-forest-900">{portal.label}</p>
                  <p className="mt-0.5 text-muted-foreground">{portal.description}</p>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
