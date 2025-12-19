import Navbar from '@/components/widgets/navbar'
import React from 'react'

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-full min-h-screen">
      {/* HEADER */}
      <Navbar />

      {/* MAIN CONTENT */}
      <main className="p-6 mt-10">
        {children}
      </main>
    </div>
  )
}

export default layout