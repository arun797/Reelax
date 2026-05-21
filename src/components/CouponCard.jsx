import './CouponCard.css'

const CouponCard = ({code, discount}) => {
  return (
    <div className="coupon-card">
      <div>
        <p className="coupon-code">
          {code}
        </p>

        <span className="coupon-text">
          {discount}
        </span>
      </div>

      <input type="radio" />
    </div>
  )
}

export default CouponCard