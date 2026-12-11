// Global set by Luma's checkout script (https://embed.lu.ma/checkout-button.js)
export {}

declare global {
  interface Window {
    luma?: {
      initCheckout: () => void
    }
  }
}
