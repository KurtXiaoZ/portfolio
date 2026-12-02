export type GalleryWidgetSize = 'small' | 'medium' | 'large';

interface GalleryImage {
  alt: string;
  file: string;
  height: number;
  size: GalleryWidgetSize;
  still?: string;
  width: number;
}

export const GALLERY_IMAGES: readonly GalleryImage[] = [
  {
    alt: 'PayPal checkout payment options in a horizontal carousel',
    file: 'payment-method-carousel.gif',
    height: 276,
    size: 'small',
    still: 'payment-method-carousel.png',
    width: 860,
  },
  {
    alt: 'PayPal Everywhere launch visual showing debit card management, automatic reload, and contactless payment',
    file: 'paypal-everywhere-launch.png',
    height: 680,
    size: 'small',
    width: 1200,
  },
  {
    alt: 'Three checkout buttons for PayPal, Pay Later, and PayPal Credit',
    file: 'paypal-checkout-buttons.png',
    height: 831,
    size: 'medium',
    width: 1560,
  },
  {
    alt: 'PayPal checkout splitting a payment between a Visa card and PayPal balance',
    file: 'split-payment.gif',
    height: 664,
    size: 'small',
    still: 'split-payment.png',
    width: 800,
  },
  {
    alt: 'Applying credit card rewards points toward a PayPal checkout payment',
    file: 'card-rewards-redemption.gif',
    height: 640,
    size: 'small',
    still: 'card-rewards-redemption.png',
    width: 800,
  },
  {
    alt: 'PayPal Cashback Mastercard beside its offer in PayPal checkout',
    file: 'cashback-mastercard.png',
    height: 1800,
    size: 'large',
    width: 2880,
  },
  {
    alt: 'UK Pay in 30 checkout screen with a payment schedule and credit disclosures',
    file: 'uk-pay-in-30-ryp-phone.png',
    height: 2682,
    size: 'medium',
    width: 1395,
  },
  {
    alt: 'Opening the PayPal Credit Card application from checkout',
    file: 'paypal-credit-card-application.gif',
    height: 1430,
    size: 'medium',
    still: 'paypal-credit-card-application.png',
    width: 744,
  },
  {
    alt: 'React component library examples including cards, inputs, avatar stacks, and banners',
    file: 'pp-react-component-library.png',
    height: 1944,
    size: 'large',
    width: 3840,
  },
  {
    alt: 'Playwright trace viewer showing assertions beside a checkout test',
    file: 'playwright-single-ft.png',
    height: 1070,
    size: 'medium',
    width: 1700,
  },
  {
    alt: 'Bundle analyzer treemap showing the relative sizes of JavaScript modules',
    file: 'bundle-analyzer-treemap.png',
    height: 1970,
    size: 'medium',
    width: 2036,
  },
  {
    alt: 'Switching between PayPal balances in US dollars, British pounds, and Canadian dollars',
    file: 'multi-currency-wallet.gif',
    height: 1062,
    size: 'medium',
    still: 'multi-currency-wallet.png',
    width: 1560,
  },
  {
    alt: 'Choosing Bitcoin or Ethereum as a payment method in PayPal checkout',
    file: 'pay-with-crypto.gif',
    height: 1058,
    size: 'medium',
    still: 'pay-with-crypto.png',
    width: 1000,
  },
  {
    alt: 'Plaid bank picker opened over PayPal checkout',
    file: 'plaid-checkout-sheet.png',
    height: 1880,
    size: 'small',
    width: 1120,
  },
];
