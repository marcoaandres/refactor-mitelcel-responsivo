import React from 'react'

export const Card = ({ children}: { children: React.ReactNode }) => {
  return (
    <section className="PaymentInfo">
        <div className="PaymentInfo__card">
            {children}
        </div>
    </section>
  )
}
