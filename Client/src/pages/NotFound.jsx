import React from 'react'
import { useNavigate } from 'react-router-dom'

const NotFound = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6 bg-surface">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-20 h-20 bg-accent/10 border-2 border-accent/20 text-accent rounded-3xl mx-auto flex items-center justify-center font-black text-3xl shadow-inner">
          404
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold text-navy-950 tracking-tight">Page Not Found</h1>
          <p className="text-sm text-text-secondary">
            The page you are looking for doesn't exist, has been removed, or is temporarily unavailable.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={() => navigate('/')}
            className="w-full sm:w-auto px-6 py-3 bg-navy-950 hover:bg-navy-900 text-white text-xs font-bold rounded-xl shadow cursor-pointer transition-all"
          >
            ← Back to Home
          </button>
          <button
            onClick={() => navigate('/cars')}
            className="w-full sm:w-auto px-6 py-3 bg-white border border-border text-navy-950 text-xs font-bold rounded-xl hover:bg-surface cursor-pointer transition-all"
          >
            Explore Cars
          </button>
        </div>
      </div>
    </div>
  )
}

export default NotFound
