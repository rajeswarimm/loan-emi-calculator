# Loan EMI Calculator

A responsive Loan EMI Calculator built using React.js that helps users estimate their monthly loan repayments, total interest, and total payable amount.

## Features

- Loan EMI calculation
- Principal and interest breakdown
- Input validation
- Zero-interest loan support
- Interactive donut chart
- Reset functionality
- Responsive design
- Indian currency formatting

## Technologies Used

- React.js
- JavaScript (ES6+)
- Tailwind CSS
- Recharts
- Vite
- ESLint

## React Concepts Used

- Functional components
- useState Hook
- Controlled inputs
- Props
- Conditional rendering
- Event handling
- Reusable components

## Installation and Setup

1. Install project dependencies: `npm install`
2. Start the development server: `npm run dev`
3. Create a production build: `npm run build`
4. Run code quality checks: `npm run lint`

## EMI Formula

EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)

- P: Principal loan amount
- r: Monthly interest rate
- n: Total repayment months

For zero-interest loans, EMI is calculated by dividing the principal amount by the total repayment months.

## Disclaimer

The calculated amounts are estimates and may vary depending on actual lender terms.

## Author

Rajeswari MM