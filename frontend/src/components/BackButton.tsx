import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface BackButtonProps {
  fallbackPath?: string;
  label?: string;
}

export const BackButton: React.FC<BackButtonProps> = ({
  fallbackPath,
  label
}) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const target = fallbackPath || (isAuthenticated ? '/dashboard' : '/');
  const buttonLabel = label || (isAuthenticated ? 'Back to Dashboard' : 'Back to Home');

  return (
    <button
      type="button"
      onClick={() => navigate(target)}
      className="btn-secondary"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '7px 14px',
        fontSize: '0.84rem',
        fontWeight: 600,
        marginBottom: '18px',
        borderRadius: '10px',
        cursor: 'pointer'
      }}
    >
      <ArrowLeft size={15} />
      <span>{buttonLabel}</span>
    </button>
  );
};

export default BackButton;
