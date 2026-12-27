import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import AuthLayout from '../../components/auth/AuthLayout';
import styles from './AuthForms.module.css';

export const ResetPasswordPage: React.FC = () => {
  return (
    <AuthLayout
      title="Password Reset Unavailable"
      subtitle="Email-based password recovery is temporarily disabled."
      tagline="Account Security"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div className={`${styles.alertBanner} ${styles.alertError}`}>
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 1 }} />
          <div>
            <p style={{ fontWeight: 600, marginBottom: 4 }}>Password Reset Disabled</p>
            <p>
              Password reset is currently disabled until email delivery (SMTP) is configured.
            </p>
          </div>
        </div>

        <Link
          to="/login"
          className={styles.submitBtn}
          style={{ textDecoration: 'none' }}
        >
          <ArrowLeft size={15} />
          <span>Back to Sign In</span>
        </Link>
      </div>
    </AuthLayout>
  );
};

export default ResetPasswordPage;
