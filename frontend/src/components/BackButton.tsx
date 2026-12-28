import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface BackButtonProps {
  fallbackPath?: string;
  label?: string;
}

export const BackButton: React.FC<BackButtonProps> = ({
  fallbackPath = '/dashboard',
  label = 'Back'
}) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate(fallbackPath);
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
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
      <span>{label}</span>
    </button>
  );
};

export default BackButton;
