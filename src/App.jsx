import { useState } from 'react'
import LoanChart from './components/LoanChart'
import './App.css'

function App() {


  const [amount, setAmount] = useState('')
  const [interest, setInterest] = useState('')
  const [tenure, setTenure] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')



  const calculateEMI = () => {
  const P = Number(amount)
  const annualRate = Number(interest)
  const years = Number(tenure)

  if (
    amount.trim() === '' ||
    interest.trim() === '' ||
    tenure.trim() === '' ||
    !Number.isFinite(P) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(years) ||
    P <= 0 ||
    annualRate < 0 ||
    years <= 0 ||
    !Number.isInteger(years * 12)
  ) {
    setError('Please enter valid loan details.')
    setResult(null)
    return
  }

  setError('')

  const r = annualRate / 12 / 100
  const n = years * 12

  const emi = r === 0
    ? P / n
    : (P * r * Math.pow(1 + r, n)) /
      (Math.pow(1 + r, n) - 1)

  const totalPayment = emi * n
  const totalInterest = totalPayment - P

  setResult({
    emi,
    totalPayment,
    totalInterest
  })
}

  const resetCalculator = () => {
    setAmount('')
    setInterest('')
    setTenure('')
    setResult(null)
    setError('')
  }



return (
  <main className="min-h-screen bg-slate-100 px-4 py-12">
    <div className="max-w-5xl mx-auto">

      {/* Header */}
      <header className="text-center mb-10">
        <span className="text-sm font-semibold text-teal-700 uppercase tracking-widest">
          Financial Planning Tool
        </span>

        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">
          Loan EMI Calculator
        </h1>

        <p className="text-slate-500 mt-3">
          Calculate your monthly payments and plan your finances.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">

        {/* Loan Details */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">

          <h2 className="text-xl font-semibold text-slate-900 mb-6">
            Loan Details
          </h2>

          <div className="space-y-5">

            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-slate-700 mb-2">
                Loan Amount (₹)
              </label>

              <input
                id="amount"
                type="number"
                placeholder="Enter loan amount"
                onWheel={(e) => e.currentTarget.blur()}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div>
              <label htmlFor="interest" className="block text-sm font-medium text-slate-700 mb-2">
                Annual Interest Rate (%)
              </label>

              <input
                id="interest"
                type="number"
                placeholder="Enter interest rate"
                onWheel={(e) => e.currentTarget.blur()}
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div>
              <label htmlFor="tenure" className="block text-sm font-medium text-slate-700 mb-2">
                Loan Tenure (Years)
              </label>

              <input
                id="tenure"
                type="number"
                placeholder="Enter loan tenure"
                onWheel={(e) => e.currentTarget.blur()}
                value={tenure}
                onChange={(e) => setTenure(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            {error && (
              <p role="alert" className="bg-red-50 text-red-600 text-sm rounded-lg p-3">
                {error}
              </p>
            )}

            <div className="flex gap-3">
              <button
                onClick={calculateEMI}
                className="flex-1 bg-teal-700 hover:bg-teal-800 text-white font-semibold py-3 rounded-lg transition-colors cursor-pointer"
              >
                Calculate EMI
              </button>

              <button
                onClick={resetCalculator}
                className="px-6 py-3 border border-slate-300 rounded-lg text-slate-700 font-semibold hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Reset
              </button>
            </div>

          </div>
        </section>

        {/* Loan Summary */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">

          <h2 className="text-xl font-semibold text-slate-900 mb-6">
            Repayment Summary
          </h2>

          {result ? (
            <div className="space-y-6" aria-live="polite">

              <div className="bg-teal-50 rounded-xl p-6 text-center">
                <p className="text-sm text-teal-700">
                  Monthly EMI
                </p>

                <h3 className="text-3xl font-bold text-teal-800 mt-2">
                  ₹{result.emi.toLocaleString('en-IN', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
                </h3>
              </div>

              <LoanChart
                principal={result.totalPayment - result.totalInterest}
                interest={result.totalInterest}
              />

              <div className="flex justify-between gap-4 border-b border-slate-200 pb-4">
                <span className="text-slate-500">
                  Principal Amount
                </span>

                <span className="font-semibold">
                  ₹{(result.totalPayment - result.totalInterest).toLocaleString('en-IN', {
                    maximumFractionDigits: 2
                  })}
                </span>
              </div>

              <div className="flex justify-between gap-4 border-b border-slate-200 pb-4">
                <span className="text-slate-500">
                  Total Interest
                </span>

                <span className="font-semibold">
                  ₹{result.totalInterest.toLocaleString('en-IN', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="font-semibold text-slate-700">
                  Total Payment
                </span>

                <span className="font-bold text-teal-700">
                  ₹{result.totalPayment.toLocaleString('en-IN', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
                </span>
              </div>

            </div>
          ) : (
            <div className="bg-slate-50 rounded-xl p-10 text-center text-slate-500">
              Enter your loan details and calculate to view your repayment summary.
            </div>
          )}

        </section>
      </div>

      <footer className="text-center text-xs text-slate-500 mt-8">
        Calculations are estimates and may vary from actual lender terms.
      </footer>

    </div>
  </main>
)
}

export default App
