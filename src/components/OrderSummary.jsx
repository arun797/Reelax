import './OrderSummary.css'

import CouponCard from './CouponCard'

const OrderSummary = () => {
  return (
    <div className="summary-card">
      <h2 className="summary-title">
        Order Summary
      </h2>

      <div className="plan-card">
        <div>
          <h1 className="price">
            ₹4,999
          </h1>

          <span className="month-text">
            /month
          </span>
        </div>

        <div>
          <p className="selected-text">
            SELECTED PLAN
          </p>

          <h3>Startup</h3>
        </div>
      </div>

      <button className="upgrade-btn">
        Upgrade to Growth Plan
      </button>

      <div className="wallet-card">
        <p>Wallet Balance</p>

        <button className="apply-btn">
          Apply
        </button>
      </div>

      <div className="coupon-section">
        <h4>Apply Coupon</h4>

        <input
          type="text"
          placeholder="Enter coupon code"
          className="coupon-input"
        />

        <CouponCard
          code="WELCOME20"
          discount="20% off"
        />

        <CouponCard
          code="ANNUAL50"
          discount="50% off"
        />
      </div>

      <div className="price-details">
        <div className="price-row">
          <p>Subtotal</p>
          <p>₹14,999.00</p>
        </div>

        <div className="price-row">
          <p>Tax (18% GST)</p>
          <p>₹1,079.64</p>
        </div>
      </div>

      <div className="total-row">
        <h3>Total due today</h3>

        <h2>₹16,078.64</h2>
      </div>

      <button className="payment-btn">
        Proceed to Payment
      </button>
    </div>
  )
}

export default OrderSummary