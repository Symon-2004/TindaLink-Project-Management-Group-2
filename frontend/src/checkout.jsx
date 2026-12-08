import { useState } from 'react';
import './Checkout.css';

const DEFAULT_ORDER_ITEMS = [
  {
    id: 1,
    name: 'Everyday Tote Bag',
    qty: 1,
    unitPrice: 450,
    totalPrice: 450,
  },
  {
    id: 2,
    name: 'Wireless Mini Speaker',
    qty: 2,
    unitPrice: 799,
    totalPrice: 1598,
  },
];

const PAYMENT_OPTIONS = [
  {
    id: 'gcash',
    name: 'GCash',
    description: "Pay using your seller's GCash account.",
    accountLabel: 'Seller GCash Account',
    mobileNo: '0917 892 4567',
    accountName: 'Peachy Finds Store',
  },
  {
    id: 'maya',
    name: 'Maya',
    description: "Pay using your seller's Maya account.",
    accountLabel: 'Seller Maya Account',
    mobileNo: '0917 892 4567',
    accountName: 'Peachy Finds Store',
  },
  {
    id: 'cod',
    name: 'Cash on Delivery',
    description: 'Pay when your order is delivered.',
  },
];

export default function Checkout({
  onNavigateCart,
  onNavigateHome,
  onNavigatePayment,
  onNavigateOrderConfirm,
}) {
  const [fullName, setFullName] = useState('Peachy Mahaleel M. Mangaoang');
  const [email, setEmail] = useState('peachy@email.com');
  const [contactNumber, setContactNumber] = useState('09xx xxx xxxx');
  const [addressLine, setAddressLine] = useState('Blk 2, Lot 10, Example Street');
  const [cityProvince, setCityProvince] = useState('Makati City, Metro Manila');
  const [paymentMethod, setPaymentMethod] = useState('gcash');

  const [orderItems] = useState(DEFAULT_ORDER_ITEMS);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCodSuccessModal, setShowCodSuccessModal] = useState(false);

  const totalAmount = orderItems.reduce((acc, item) => acc + item.totalPrice, 0);
  const activeMethodObj =
    PAYMENT_OPTIONS.find((opt) => opt.id === paymentMethod) || PAYMENT_OPTIONS[0];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (paymentMethod === 'gcash' || paymentMethod === 'maya') {
      if (onNavigatePayment) {
        onNavigatePayment(paymentMethod);
        return;
      }
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowCodSuccessModal(true);
    }, 400);
  };

  return (
    <div className="checkout-page">
      {/* 1. TOP NAVBAR */}
      <header className="checkout-navbar">
        <div className="checkout-navbar-container">
          <div
            className="checkout-logo"
            onClick={() => {
              if (onNavigateHome) onNavigateHome();
            }}
          >
            <div className="checkout-logo-icon">
              <svg viewBox="0 0 36 36" fill="none">
                <rect x="4" y="4" width="28" height="28" rx="8" fill="url(#checkoutGrad)" />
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
                  <linearGradient id="checkoutGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#6366F1" />
                    <stop offset="0.55" stopColor="#8B5CF6" />
                    <stop offset="1" stopColor="#D946EF" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className="checkout-logo-text">
              Tinda<span className="checkout-logo-accent">Link</span>
            </span>
          </div>

          <div className="checkout-nav-actions">
            <button
              type="button"
              className="checkout-back-btn"
              onClick={() => {
                if (onNavigateCart) onNavigateCart();
                else if (onNavigateHome) onNavigateHome();
              }}
            >
              ← Back to Cart
            </button>
          </div>
        </div>
      </header>

      {/* 2. MAIN CHECKOUT CONTENT */}
      <main className="checkout-main">
        <div className="checkout-header-area">
          <h1 className="checkout-title">Checkout</h1>
          <p className="checkout-subtitle">
            Customer information, delivery address, payment method, and order summary.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="checkout-content-layout">
          {/* Left Column: Customer Info, Delivery Address, & Payment Method */}
          <div className="checkout-forms-card">
            {/* Customer Information */}
            <section className="checkout-form-section">
              <h2 className="checkout-section-heading">Customer Information</h2>

              <div className="checkout-field-group">
                <label htmlFor="fullName" className="checkout-field-label">
                  Full name
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Juan Dela Cruz"
                  className="checkout-input"
                />
              </div>

              <div className="checkout-field-group">
                <label htmlFor="emailAddress" className="checkout-field-label">
                  Email address
                </label>
                <input
                  id="emailAddress"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. you@example.com"
                  className="checkout-input"
                />
              </div>

              <div className="checkout-field-group">
                <label htmlFor="contactNumber" className="checkout-field-label">
                  Contact number
                </label>
                <input
                  id="contactNumber"
                  type="tel"
                  required
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  placeholder="09xx xxx xxxx"
                  className="checkout-input"
                />
              </div>
            </section>

            {/* Delivery Address */}
            <section className="checkout-form-section checkout-section-spaced">
              <h2 className="checkout-section-heading">Delivery Address</h2>

              <div className="checkout-field-group">
                <label htmlFor="addressLine" className="checkout-field-label">
                  Address line
                </label>
                <input
                  id="addressLine"
                  type="text"
                  required
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  placeholder="Blk, Lot, Street, Barangay"
                  className="checkout-input"
                />
              </div>

              <div className="checkout-field-group">
                <label htmlFor="cityProvince" className="checkout-field-label">
                  City / Province
                </label>
                <input
                  id="cityProvince"
                  type="text"
                  required
                  value={cityProvince}
                  onChange={(e) => setCityProvince(e.target.value)}
                  placeholder="City, Province / Region"
                  className="checkout-input"
                />
              </div>
            </section>

            {/* Payment Method */}
            <section className="checkout-form-section checkout-section-spaced">
              <h2 className="checkout-section-heading">Payment Method</h2>

              <div className="checkout-payment-list" role="radiogroup" aria-label="Payment Method">
                {PAYMENT_OPTIONS.map((option) => {
                  const isSelected = paymentMethod === option.id;
                  return (
                    <div
                      key={option.id}
                      role="radio"
                      aria-checked={isSelected}
                      tabIndex={0}
                      className={`checkout-payment-card ${isSelected ? 'active' : ''}`}
                      onClick={() => setPaymentMethod(option.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setPaymentMethod(option.id);
                        }
                      }}
                    >
                      <div className="checkout-payment-header">
                        <div>
                          <span className="checkout-payment-name">{option.name}</span>
                          <p className="checkout-payment-desc">{option.description}</p>
                        </div>
                        <div className={`checkout-radio-ring ${isSelected ? 'selected' : ''}`}>
                          {isSelected && <div className="checkout-radio-dot" />}
                        </div>
                      </div>

                      {isSelected && (option.id === 'gcash' || option.id === 'maya') && (
                        <div className="checkout-ewallet-box">
                          <div className="checkout-ewallet-badge">{option.accountLabel}</div>
                          <p>
                            <strong>Mobile No:</strong> {option.mobileNo}
                          </p>
                          <p>
                            <strong>Account Name:</strong> {option.accountName}
                          </p>
                          <p className="checkout-ewallet-hint">
                            After pressing Checkout, you will be redirected to upload your proof of payment.
                          </p>
                        </div>
                      )}

                      {isSelected && option.id === 'cod' && (
                        <div className="checkout-cod-box">
                          <p>
                            ✓ Please prepare the exact amount of{' '}
                            <strong>₱ {totalAmount.toLocaleString()}</strong> upon delivery.
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Column: Order Summary Card */}
          <aside className="checkout-summary-card">
            <h2 className="checkout-summary-title">Order Summary</h2>

            <div className="checkout-items-list">
              {orderItems.map((item) => (
                <div key={item.id} className="checkout-item-row">
                  <span className="checkout-item-name">
                    {item.name} ×{item.qty}
                  </span>
                  <span className="checkout-item-price">
                    ₱ {item.totalPrice.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div className="checkout-method-summary-row">
              <span className="checkout-method-summary-label">Payment Method</span>
              <span className="checkout-method-summary-value">{activeMethodObj.name}</span>
            </div>

            <div className="checkout-total-row">
              <span className="checkout-total-label">Total</span>
              <span className="checkout-total-amount">
                ₱ {totalAmount.toLocaleString()}
              </span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="checkout-submit-btn"
            >
              {isSubmitting ? 'Processing...' : 'Checkout'}
            </button>
          </aside>
        </form>
      </main>

      {/* Cash on Delivery Order Placed Successfully Notification Modal */}
      {showCodSuccessModal && (
        <div className="checkout-modal-backdrop" onClick={() => setShowCodSuccessModal(false)}>
          <div
            className="checkout-modal-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cod-success-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="checkout-modal-badge">✓</div>
            <h3 id="cod-success-title">Order Placed Successfully!</h3>
            <p className="checkout-modal-text">
              Your order for <strong>{fullName}</strong> at{' '}
              <strong>
                {addressLine}, {cityProvince}
              </strong>{' '}
              via <strong>{activeMethodObj.name}</strong> has been placed successfully. Total
              payable upon delivery:{' '}
              <span className="checkout-modal-total">₱ {totalAmount.toLocaleString()}</span>.
            </p>
            <div className="checkout-modal-actions">
              <button
                type="button"
                className="checkout-modal-pay-btn"
                onClick={() => {
                  setShowCodSuccessModal(false);
                  if (onNavigateOrderConfirm) onNavigateOrderConfirm('cod');
                  else if (onNavigateHome) onNavigateHome();
                }}
              >
                View Order Confirmation
              </button>
              <button
                type="button"
                className="checkout-modal-cancel-btn"
                onClick={() => {
                  setShowCodSuccessModal(false);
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