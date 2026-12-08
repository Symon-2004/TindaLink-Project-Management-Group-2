import { useRef, useState } from 'react';
import './Payment.css';

const EWALLET_INFO = {
  gcash: {
    name: 'GCash',
    badge: 'Seller GCash Account',
    mobileNo: '0917 892 4567',
    accountName: 'Peachy Finds Store',
  },
  maya: {
    name: 'Maya',
    badge: 'Seller Maya Account',
    mobileNo: '0917 892 4567',
    accountName: 'Peachy Finds Store',
  },
};

export default function Payment({
  paymentMethod = 'gcash',
  totalAmount = 2048,
  onNavigateHome,
  onNavigateCheckout,
  onNavigateOrderConfirm,
}) {
  const methodKey = paymentMethod === 'maya' ? 'maya' : 'gcash';
  const wallet = EWALLET_INFO[methodKey];

  const [uploadedFileName, setUploadedFileName] = useState('');
  const [referenceNumber, setReferenceNumber] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('Awaiting proof of payment');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOrderCreated, setIsOrderCreated] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFileName(file.name);
      setErrorMessage('');
    }
  };

  const handleTriggerUpload = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleReferenceChange = (e) => {
    const rawValue = e.target.value;
    const numericOnly = rawValue.replace(/\D/g, '');
    setReferenceNumber(numericOnly);

    if (rawValue !== numericOnly) {
      setErrorMessage('Only numbers are allowed for the reference number.');
    } else if (errorMessage) {
      setErrorMessage('');
    }
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();

    if (!uploadedFileName) {
      setErrorMessage('Please upload your proof of payment receipt.');
      return;
    }

    const cleanedReference = referenceNumber.trim();
    if (!cleanedReference) {
      setErrorMessage('Please enter your payment reference number.');
      return;
    }

    if (!/^\d+$/.test(cleanedReference)) {
      setErrorMessage('Reference number must contain numbers only.');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsOrderCreated(true);
      setPaymentStatus('Payment Confirmed');
      setShowSuccessModal(true);
    }, 450);
  };

  return (
    <div className="payment-page">
      {/* 1. TOP NAVBAR */}
      <header className="payment-navbar">
        <div className="payment-navbar-container">
          <div
            className="payment-logo"
            onClick={() => {
              if (onNavigateHome) onNavigateHome();
            }}
          >
            <div className="payment-logo-icon">
              <svg viewBox="0 0 36 36" fill="none">
                <rect x="4" y="4" width="28" height="28" rx="8" fill="url(#paymentGrad)" />
                <path
                  d="M13 13V11C13 9 15 7 18 7C21 7 23 9 23 11V13"
                  stroke="white"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <rect x="9" y="13" width="18" height="15" rx="3" fill="white" />
                <path
                  d="M14 17C14 19 16 20.5 18 20.5C20 20.5 22 19 22 17"
                  stroke="#7C3AED"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="paymentGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#6366F1" />
                    <stop offset="0.55" stopColor="#8B5CF6" />
                    <stop offset="1" stopColor="#D946EF" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className="payment-logo-text">
              Tinda<span className="payment-logo-accent">Link</span>
            </span>
          </div>

          <div className="payment-nav-actions">
            <button
              type="button"
              className="payment-back-btn"
              onClick={() => {
                if (onNavigateCheckout) onNavigateCheckout();
                else if (onNavigateHome) onNavigateHome();
              }}
            >
              ← Back to Checkout
            </button>
          </div>
        </div>
      </header>

      {/* 2. MAIN PROOF OF PAYMENT CONTENT */}
      <main className="payment-main">
        <div className="payment-header-area">
          <h1 className="payment-title">Proof of Payment</h1>
          <p className="payment-subtitle">
            Upload your {wallet.name} receipt and enter your reference number to complete checkout.
          </p>
        </div>

        {isOrderCreated && (
          <div className="payment-success-banner" role="status">
            <div className="payment-success-banner-icon">✓</div>
            <div className="payment-success-banner-copy">
              <strong>Order Created Successfully!</strong>
              <span>
                Your {wallet.name} payment for ₱ {totalAmount.toLocaleString()} has been confirmed.
              </span>
            </div>
            {onNavigateOrderConfirm && (
              <button
                type="button"
                className="payment-banner-cta"
                onClick={() => onNavigateOrderConfirm()}
              >
                View Order Confirmation
              </button>
            )}
          </div>
        )}

        <div className="payment-content-layout">
          {/* Left Column: Proof of Payment + Separate Reference Number Box */}
          <form onSubmit={handleCheckoutSubmit} className="payment-forms-card">
            {/* Seller E-Wallet Details Reminder */}
            <div className="payment-gcash-seller-box">
              <div className="payment-gcash-badge">{wallet.badge}</div>
              <div className="payment-gcash-details">
                <p>
                  <strong>Mobile No:</strong> {wallet.mobileNo}
                </p>
                <p>
                  <strong>Account Name:</strong> {wallet.accountName}
                </p>
              </div>
            </div>

            {/* Box 1: Proof of Payment Upload */}
            <section className="payment-box-card">
              <h2 className="payment-section-heading">Proof of Payment</h2>
              <p className="payment-box-helper">
                Upload a screenshot or PDF copy of your {wallet.name} transfer receipt.
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,application/pdf"
                className="payment-hidden-file-input"
                onChange={handleFileUpload}
              />

              <div className="payment-upload-box">
                <button
                  type="button"
                  className="payment-upload-btn"
                  onClick={handleTriggerUpload}
                >
                  {uploadedFileName ? 'Change Proof' : 'Upload Proof'}
                </button>

                {uploadedFileName ? (
                  <div className="payment-uploaded-tag">
                    <span>📎 {uploadedFileName}</span>
                    <button
                      type="button"
                      className="payment-remove-file"
                      onClick={() => {
                        setUploadedFileName('');
                        if (fileInputRef.current) fileInputRef.current.value = '';
                      }}
                      aria-label="Remove uploaded file"
                    >
                      ×
                    </button>
                  </div>
                ) : (
                  <span className="payment-upload-placeholder">
                    No file selected yet (JPG, PNG, or PDF)
                  </span>
                )}
              </div>
            </section>

            {/* Box 2: Reference Number (Separate Box) */}
            <section className="payment-box-card">
              <label htmlFor="payment-reference-number" className="payment-section-heading">
                Reference Number
              </label>
              <p className="payment-box-helper">
                Enter the transaction reference number shown on your {wallet.name} receipt (numbers only).
              </p>

              <input
                id="payment-reference-number"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={referenceNumber}
                onChange={handleReferenceChange}
                placeholder="e.g. 123456789012"
                className="payment-reference-input"
              />
            </section>

            {errorMessage && (
              <p className="payment-error-text" role="alert">
                {errorMessage}
              </p>
            )}

            <div className="payment-actions-row">
              <button
                type="submit"
                disabled={isSubmitting}
                className="payment-submit-btn"
              >
                {isSubmitting ? 'Processing...' : 'Checkout'}
              </button>
            </div>
          </form>

          {/* Right Column: Order Total Card */}
          <aside className="payment-summary-card">
            <h2 className="payment-summary-title">Order Total</h2>

            <div className="payment-summary-row">
              <span className="payment-summary-label">Method</span>
              <span className="payment-summary-value">{wallet.name}</span>
            </div>

            <div className="payment-summary-row payment-summary-row-spaced">
              <span className="payment-summary-label">Items</span>
              <span className="payment-summary-value">
                ₱ {totalAmount.toLocaleString()}
              </span>
            </div>

            <div className="payment-summary-divider" />

            <div className="payment-total-row">
              <span className="payment-total-label">Total</span>
              <span className="payment-total-amount">
                ₱ {totalAmount.toLocaleString()}
              </span>
            </div>

            <div className={`payment-status-badge ${isOrderCreated ? 'confirmed' : ''}`}>
              <span>Payment status: {paymentStatus}</span>
            </div>
          </aside>
        </div>
      </main>

      {/* Order Created Successfully Notification Modal */}
      {showSuccessModal && (
        <div className="payment-modal-backdrop" onClick={() => setShowSuccessModal(false)}>
          <div
            className="payment-modal-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="payment-order-created-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="payment-modal-badge">✓</div>
            <h3 id="payment-order-created-title">Order Created Successfully!</h3>
            <p className="payment-modal-text">
              Your order has been successfully created and your{' '}
              <strong>{wallet.name}</strong> payment for{' '}
              <strong>₱ {totalAmount.toLocaleString()}</strong> has been confirmed.
              {referenceNumber && (
                <span className="payment-ref-badge">
                  Reference No: <strong>{referenceNumber}</strong>
                </span>
              )}
              {uploadedFileName && (
                <span className="payment-file-note">
                  Proof uploaded: <strong>{uploadedFileName}</strong>
                </span>
              )}
            </p>
            <div className="payment-modal-actions">
              <button
                type="button"
                className="payment-modal-btn"
                onClick={() => {
                  setShowSuccessModal(false);
                  if (onNavigateOrderConfirm) onNavigateOrderConfirm();
                  else if (onNavigateHome) onNavigateHome();
                }}
              >
                View Order Confirmation
              </button>
              <button
                type="button"
                className="payment-modal-secondary-btn"
                onClick={() => {
                  setShowSuccessModal(false);
                  if (onNavigateHome) onNavigateHome();
                }}
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}