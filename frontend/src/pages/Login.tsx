import React, { useEffect, useState, useRef, useCallback } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, AlertCircle } from 'lucide-react';
import { useShop } from '../hooks/useShop';
import SectionHeader from '../components/ui/SectionHeader';
import Card from '../components/ui/Card';
import TextField from '../components/ui/TextField';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import toast from '../components/ui/Toast';

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  form?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
  const navigate = useNavigate();
  const { token, setToken, backendUrl } = useShop();

  const [currentState, setCurrentState] = useState<'Login' | 'Sign Up'>('Login');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  
  // UI states
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errors, setErrors] = useState<FormErrors>({});
  
  const liveRef = useRef<HTMLDivElement>(null);

  // Intended post-login navigation check
  useEffect(() => {
    if (token) {
      // Check if user came from cart/checkout redirect
      const redirectPath = sessionStorage.getItem('redirectAfterLogin') || '/';
      sessionStorage.removeItem('redirectAfterLogin');
      navigate(redirectPath);
    }
  }, [token, navigate]);

  // ─── Input Validation ────────────────────────────────────────────────────────

  const validateField = (fieldName: string, value: string): string => {
    const trimmed = value.trim();
    if (!trimmed) {
      const labels: Record<string, string> = {
        name: 'Name',
        email: 'Email address',
        password: 'Password',
      };
      return `${labels[fieldName]} is required.`;
    }
    if (fieldName === 'email' && !EMAIL_REGEX.test(trimmed)) {
      return 'Enter a valid email address.';
    }
    if (fieldName === 'password' && currentState === 'Sign Up' && trimmed.length < 6) {
      return 'Password must be at least 6 characters.';
    }
    return '';
  };

  const handleBlur = (fieldName: string, value: string) => {
    const errorMsg = validateField(fieldName, value);
    setErrors(prev => ({ ...prev, [fieldName]: errorMsg || undefined }));
  };

  // ─── Form Handlers ───────────────────────────────────────────────────────────

  const toggleForm = (state: 'Login' | 'Sign Up') => {
    setCurrentState(state);
    setName('');
    setEmail('');
    setPassword('');
    setErrors({});
    setShowPassword(false);
  };

  const onSubmitHandler = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Re-validate all fields on submit
    const currentErrors: FormErrors = {};
    if (currentState === 'Sign Up') {
      const nameErr = validateField('name', name);
      if (nameErr) currentErrors.name = nameErr;
    }
    const emailErr = validateField('email', email);
    if (emailErr) currentErrors.email = emailErr;
    const passwordErr = validateField('password', password);
    if (passwordErr) currentErrors.password = passwordErr;

    if (Object.keys(currentErrors).length > 0) {
      setErrors(currentErrors);
      // Announce errors to screen readers
      if (liveRef.current) {
        liveRef.current.textContent = `Submission blocked. Fix errors: ${Object.values(currentErrors).join(' ')}`;
      }
      return;
    }

    setSubmitting(true);
    setErrors({});

    try {
      if (currentState === 'Sign Up') {
        // Register API endpoint
        const response = await axios.post(`${backendUrl}/api/users/register`, {
          name,
          email,
          password,
        });
        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem('token', response.data.token);
          toast.success(response.data.msg || 'Registration successful.');
        } else {
          setErrors({ form: response.data.msg || 'Registration failed.' });
        }
      } else {
        // Login API endpoint
        const response = await axios.post(`${backendUrl}/api/users/login`, {
          email,
          password,
        });
        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem('token', response.data.token);
          toast.success(response.data.msg || 'Login successful.');
        } else {
          setErrors({ form: response.data.msg || 'Incorrect email or password.' });
        }
      }
    } catch (error: any) {
      console.error('Authentication error:', error);
      let errorMsg = 'Network connection failed. Please check your connection.';
      if (error.response && error.response.data) {
        errorMsg = error.response.data.message || error.response.data.msg || errorMsg;
      } else if (error.message) {
        errorMsg = error.message;
      }
      setErrors({ form: errorMsg });
      toast.error(errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-[75vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-base-alabaster">
      {/* Screen-reader error announcer */}
      <div ref={liveRef} role="alert" aria-live="assertive" className="sr-only" />

      {/* Authentication Card (Max width bounded) */}
      <Card padding="md" className="w-full max-w-[420px] border border-base-ink/10 flex flex-col gap-6">
        
        {/* Dynamic Headers */}
        <div className="flex flex-col gap-2">
          <SectionHeader
            title={currentState === 'Login' ? 'Welcome Back' : 'Create Account'}
            aligned="center"
            showDivider={false}
          />
          <p className="font-sans text-xs text-muted-ink text-center leading-relaxed">
            {currentState === 'Login' 
              ? 'Sign in to access your orders, cart, and profile information.' 
              : 'Sign up to build your capsule collection wardrobe.'}
          </p>
        </div>

        {/* Form Container */}
        <form onSubmit={onSubmitHandler} className="flex flex-col gap-4" noValidate>
          
          {/* Display general validation/network errors */}
          {errors.form && (
            <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-sm text-red-700 font-sans text-xs">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{errors.form}</span>
            </div>
          )}

          {/* Name input (Sign Up mode only) */}
          {currentState === 'Sign Up' && (
            <TextField
              label="Name"
              name="name"
              type="text"
              value={name}
              onChange={e => {
                setName(e.target.value);
                setErrors(prev => ({ ...prev, name: undefined }));
              }}
              onBlur={() => handleBlur('name', name)}
              error={errors.name}
              disabled={submitting}
              autoComplete="name"
              required
            />
          )}

          {/* Email input */}
          <TextField
            label="Email Address"
            name="email"
            type="email"
            value={email}
            onChange={e => {
              setEmail(e.target.value);
              setErrors(prev => ({ ...prev, email: undefined }));
            }}
            onBlur={() => handleBlur('email', email)}
            error={errors.email}
            disabled={submitting}
            autoComplete="username email"
            required
          />

          {/* Password input with Toggle visibility */}
          <div className="relative">
            <TextField
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={e => {
                setPassword(e.target.value);
                setErrors(prev => ({ ...prev, password: undefined }));
              }}
              onBlur={() => handleBlur('password', password)}
              error={errors.password}
              disabled={submitting}
              autoComplete={currentState === 'Login' ? 'current-password' : 'new-password'}
              className="pr-10"
              required
            />
            
            {/* Eye Toggle button */}
            <button
              type="button"
              onClick={() => setShowPassword(prev => !prev)}
              disabled={submitting}
              className="absolute right-3.5 top-[33px] text-muted-ink hover:text-base-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focal-accent rounded"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword 
                ? <EyeOff className="h-4 w-4 stroke-[1.8]" /> 
                : <Eye className="h-4 w-4 stroke-[1.8]" />}
            </button>
          </div>

          {/* Mode Switch triggers & Shopping Link */}
          <div className="flex items-center justify-between text-xs text-muted-ink mt-1 flex-wrap gap-2">
            {currentState === 'Login' && (
              <a href="#forgot" className="hover:text-base-ink transition-colors duration-200">
                Forgot password?
              </a>
            )}
            
            {currentState === 'Login' ? (
              <button
                type="button"
                disabled={submitting}
                onClick={() => toggleForm('Sign Up')}
                className="font-bold text-focal-accent hover:underline focus-visible:outline-none disabled:opacity-50"
              >
                Create Account
              </button>
            ) : (
              <button
                type="button"
                disabled={submitting}
                onClick={() => toggleForm('Login')}
                className="font-bold text-focal-accent hover:underline focus-visible:outline-none disabled:opacity-50"
              >
                Login Here
              </button>
            )}
          </div>

          {/* Primary Submit CTA */}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={submitting}
            isLoading={submitting}
            className="w-full mt-3 font-semibold"
          >
            {currentState === 'Login' ? 'Sign In' : 'Sign Up'}
          </Button>

          {/* Footer security tag & shopping redirect */}
          <div className="flex flex-col gap-2 items-center text-center mt-3 pt-4 border-t border-base-ink/5">
            <div className="flex items-center gap-1.5 text-muted-ink">
              <Lock className="h-3 w-3 stroke-[1.5]" />
              <span className="font-sans text-[10px] tracking-wider uppercase">Secure connection</span>
            </div>
            
            <button
              type="button"
              onClick={() => navigate('/collection')}
              disabled={submitting}
              className="font-sans text-[10px] text-muted-ink hover:text-base-ink uppercase tracking-widest font-bold focus-visible:outline-none disabled:opacity-50"
            >
              ← Continue Shopping
            </button>
          </div>

        </form>
      </Card>
    </main>
  );
}
