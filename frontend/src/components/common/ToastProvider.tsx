
import { Toaster } from 'react-hot-toast'

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={10}
      toastOptions={{
        duration: 3500,
        style: {
          background: '#171816',
          color: '#F5F4EF',
          borderRadius: '12px',
          padding: '14px 18px',
          fontSize: '13px',
          fontFamily: 'Manrope, sans-serif',
          boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
        },
        success: {
          duration: 3500,
          iconTheme: {
            primary: '#8FA878',
            secondary: '#FFFFFF',
          },
        },
        error: {
          duration: 4500,
          iconTheme: {
            primary: '#E06B6B',
            secondary: '#FFFFFF',
          },
        },
      }}
    />
  )
}
