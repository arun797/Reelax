import './App.css'

import Header from './components/Header'
import BillingForm from './components/BillingForm'
import OrderSummary from './components/OrderSummary'

const App = () => {
  return (
    <div className="app-container">
      <Header />

      <div className="content-container">
        <BillingForm />
        <OrderSummary />
      </div>
    </div>
  )
}

export default App