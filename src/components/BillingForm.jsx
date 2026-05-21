import './BillingForm.css'

const BillingForm = () => {
  return (
    <div className="billing-card">
      <p className="back-text">
        ← Back to plans
      </p>

      <h2 className="title">
        Review your details
      </h2>

      <h3 className="section-title">
        Billing Information
      </h3>

      <div className="form-grid">
        <div className="input-group">
          <label>Company Name</label>
          <input type="text" />
        </div>

        <div className="input-group">
          <label>Email</label>
          <input type="email" />
        </div>

        <div className="input-group">
          <label>GST Number</label>
          <input type="text" />
        </div>

        <div className="input-group">
          <label>PAN Number</label>
          <input type="text" />
        </div>

        <div className="input-group">
          <label>Premise/House No.</label>
          <input type="text" />
        </div>

        <div className="input-group">
          <label>Street</label>
          <input type="text" />
        </div>

        <div className="input-group">
          <label>State</label>
          <select>
            <option>Select state</option>
          </select>
        </div>

        <div className="input-group">
          <label>City</label>
          <select>
            <option>Select city</option>
          </select>
        </div>

        <div className="input-group">
          <label>Country</label>
          <input type="text" />
        </div>

        <div className="input-group">
          <label>Pin Code</label>
          <input type="text" />
        </div>
      </div>

      <div className="button-group">
        <button className="cancel-btn">
          Cancel
        </button>

        <button className="save-btn">
          Save Details
        </button>
      </div>
    </div>
  )
}

export default BillingForm