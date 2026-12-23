'use client';

import React, { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  AlertTriangle,
  ArrowRight,
  User,
  Activity,
  Zap,
  Shield,
  Box,
} from 'lucide-react';
import styles from './login.module.css';
import GradientWaves from '@/components/ui/GradientWaves/GradientWaves';
import Logo from '@/components/ui/Logo';

export default function LoginPage() {
  const router = useRouter();
  const { login, signup, sendPasswordReset, firebaseUser, isLoading, error, clearError, isInitialized, initialize } =
    useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [localError, setLocalError] = useState('');

  useEffect(() => {
    const unsubscribe = initialize();
    return unsubscribe;
  }, [initialize]);

  useEffect(() => {
    if (isInitialized && firebaseUser) {
      router.replace('/select-industry');
    }
  }, [isInitialized, firebaseUser, router]);

  const handleAuth = async (e: FormEvent) => {
    e.preventDefault();
    setLocalError('');
    clearError();

    if (!email || !password || (isSignUp && !displayName)) {
      setLocalError('Please fill in all required fields.');
      return;
    }

    try {
      if (isSignUp) {
        await signup(email, password, displayName);
      } else {
        await login(email, password, rememberMe);
      }
    } catch {
      // Error is handled by the store
    }
  };

  const handleForgotPassword = async (e: FormEvent) => {
    e.preventDefault();
    if (!email) {
      setLocalError('Please enter your email address.');
      return;
    }
    try {
      await sendPasswordReset(email);
      setResetSent(true);
    } catch {
      // Error is handled by the store
    }
  };

  const displayError = localError || error;

  return (
    <div className={styles.loginPage}>
      {/* Left side - Login form */}
      <div className={styles.formSide}>
        <div className={styles.formContainer}>
          {/* Brand */}
          <div className={styles.brand}>
            <div className={styles.brandIcon} style={{ background: 'transparent', width: 'auto', padding: 0 }}>
              <Logo size={36} />
            </div>
            <div>
              <p className={styles.brandTagline}>Turning Industrial Waste Into Valuable Resources.</p>
            </div>
          </div>

          {/* Form */}
          {!showForgotPassword ? (
            <>
              <div className={styles.formHeader}>
                <h2 className={styles.formTitle}>{isSignUp ? 'Create Account' : 'Sign In'}</h2>
                <p className={styles.formSubtitle}>
                  {isSignUp ? 'Register for your waste valorization command center' : 'Access your waste valorization command center'}
                </p>
              </div>

              <form onSubmit={handleAuth} className={styles.form}>
                {isSignUp && (
                  <div className="form-group">
                    <label className="form-label" htmlFor="signup-name">
                      Display Name
                    </label>
                    <div className={styles.inputWrapper}>
                      <User size={16} className={styles.inputIcon} />
                      <input
                        id="signup-name"
                        type="text"
                        className={`form-input ${styles.inputWithIcon}`}
                        placeholder="John Doe"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        disabled={isLoading}
                      />
                    </div>
                  </div>
                )}
                <div className="form-group">
                  <label className="form-label" htmlFor="login-email">
                    Email Address
                  </label>
                  <div className={styles.inputWrapper}>
                    <Mail size={16} className={styles.inputIcon} />
                    <input
                      id="login-email"
                      type="email"
                      className={`form-input ${styles.inputWithIcon}`}
                      placeholder="operator@plant.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="email"
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="login-password">
                    Password
                  </label>
                  <div className={styles.inputWrapper}>
                    <Lock size={16} className={styles.inputIcon} />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      className={`form-input ${styles.inputWithIcon}`}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      className={styles.passwordToggle}
                      onClick={() => setShowPassword(!showPassword)}
                      tabIndex={-1}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div className={styles.formOptions}>
                  <label className={styles.checkbox}>
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <span>Remember session</span>
                  </label>
                  <button
                    type="button"
                    className={styles.forgotLink}
                    onClick={() => {
                      setShowForgotPassword(true);
                      setLocalError('');
                      clearError();
                    }}
                  >
                    Forgot password?
                  </button>
                </div>

                {displayError && (
                  <div className={styles.errorMessage}>
                    <AlertTriangle size={14} />
                    <span>{displayError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className={`btn btn--primary btn--lg ${styles.submitBtn}`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className={styles.spinner} />
                  ) : (
                    <>
                      {isSignUp ? 'Create Account' : 'Sign In'}
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>

                <div style={{ textAlign: 'center', marginTop: 'var(--space-4)' }}>
                  <button
                    type="button"
                    className={styles.forgotLink}
                    onClick={() => {
                      setIsSignUp(!isSignUp);
                      setLocalError('');
                      clearError();
                    }}
                    style={{ fontSize: 'var(--text-sm)' }}
                  >
                    {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
                  </button>
                </div>
              </form>
            </>
          ) : (
            <>
              <div className={styles.formHeader}>
                <h2 className={styles.formTitle}>Reset Password</h2>
                <p className={styles.formSubtitle}>
                  Enter your email to receive a password reset link
                </p>
              </div>

              {resetSent ? (
                <div className={styles.resetSuccess}>
                  <p>Password reset email sent. Check your inbox.</p>
                  <button
                    className={`btn btn--secondary ${styles.backBtn}`}
                    onClick={() => {
                      setShowForgotPassword(false);
                      setResetSent(false);
                    }}
                  >
                    Back to Sign In
                  </button>
                </div>
              ) : (
                <form onSubmit={handleForgotPassword} className={styles.form}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="reset-email">
                      Email Address
                    </label>
                    <div className={styles.inputWrapper}>
                      <Mail size={16} className={styles.inputIcon} />
                      <input
                        id="reset-email"
                        type="email"
                        className={`form-input ${styles.inputWithIcon}`}
                        placeholder="operator@plant.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  {displayError && (
                    <div className={styles.errorMessage}>
                      <AlertTriangle size={14} />
                      <span>{displayError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className={`btn btn--primary btn--lg ${styles.submitBtn}`}
                    disabled={isLoading}
                  >
                    {isLoading ? <span className={styles.spinner} /> : 'Send Reset Link'}
                  </button>

                  <button
                    type="button"
                    className={`btn btn--ghost ${styles.backBtn}`}
                    onClick={() => {
                      setShowForgotPassword(false);
                      setLocalError('');
                      clearError();
                    }}
                  >
                    Back to Sign In
                  </button>
                </form>
              )}
            </>
          )}

          <p className={styles.footerNote}>
            ValorTwin v1.0 — Industrial Waste Valorization Platform
          </p>
        </div>
      </div>

      {/* Right side - Industrial visual */}
      <div className={styles.visualSide}>
        <div className={styles.visualContent}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, opacity: 0.6 }}>
            <GradientWaves
              horizonColor="#00ff50"
              waveColor="#FF9FFC"
              crestColor="#FFFFFF"
              speed={0.4}
              amplitude={2.5}
              waveScale={0.6}
              waveRatio={0.9}
              swell={35}
              turbulence={20}
              tilt={1.11}
              zoom={1.0}
              height={5.5}
              fogDepth={15}
              detail="medium"
              brightness={1.0}
              opacity={1.0}
              mouseInteraction={true}
              parallaxStrength={0.5}
              grain={true}
              grainIntensity={0.05}
            />
          </div>

          <div className={styles.visualOverlay} style={{ zIndex: 1 }}>
            <div className={styles.visualStats}>
              <div className={styles.statItem}>
                <Activity size={20} />
                <div>
                  <span className={styles.statValue}>4</span>
                  <span className={styles.statLabel}>Industry Sectors</span>
                </div>
              </div>
              <div className={styles.statItem}>
                <Zap size={20} />
                <div>
                  <span className={styles.statValue}>Real-Time</span>
                  <span className={styles.statLabel}>IoT Monitoring</span>
                </div>
              </div>
              <div className={styles.statItem}>
                <Shield size={20} />
                <div>
                  <span className={styles.statValue}>3D</span>
                  <span className={styles.statLabel}>Digital Twins</span>
                </div>
              </div>
            </div>

            <h2 className={styles.visualTitle}>
              Transform Industrial Waste into Valuable Products
            </h2>
            <p className={styles.visualDescription}>
              Monitor, simulate, and optimize waste conversion processes across
              CO₂ capture, steel slag, fly ash, and bauxite residue valorization.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
