export interface GalleryImage {
  alt: string;
  file: string;
  height: number;
  narrowOnDesktop?: boolean;
  still?: string;
  width: number;
}

export const GALLERY_IMAGES: Record<
  'top' | 'left' | 'right' | 'bottom',
  readonly GalleryImage[]
> = {
  top: [
    {
      alt: 'PayPal Cashback Mastercard beside its offer in PayPal checkout',
      file: 'cashback-mastercard.png',
      height: 1800,
      width: 2880,
    },
    {
      alt: 'React component library examples including cards, inputs, avatar stacks, and banners',
      file: 'pp-react-component-library.png',
      height: 1944,
      width: 3840,
    },
  ],
  left: [
    {
      alt: 'PayPal checkout payment options in a horizontal carousel',
      file: 'payment-method-carousel.gif',
      height: 276,
      still: 'payment-method-carousel.png',
      width: 860,
    },
    {
      alt: 'UK Pay in 30 checkout screen with a payment schedule and credit disclosures',
      file: 'uk-pay-in-30-ryp-phone.png',
      height: 2682,
      narrowOnDesktop: true,
      width: 1395,
    },
    {
      alt: 'Screenshots from a live PAL checkout issue investigation',
      file: 'pal-live-issue-portrait.png',
      height: 2020,
      width: 1308,
    },
    {
      alt: 'Playwright trace viewer showing assertions beside a checkout test',
      file: 'playwright-single-ft.png',
      height: 1070,
      width: 1700,
    },
    {
      alt: 'Datadog APM flame graph showing the timing of operations in a checkout trace',
      file: 'datadog-apm-flame-graph.png',
      height: 1160,
      width: 2924,
    },
    {
      alt: 'Bundle analyzer treemap showing the relative sizes of JavaScript modules',
      file: 'bundle-analyzer-treemap.png',
      height: 1970,
      width: 2036,
    },
    {
      alt: 'Applying credit card rewards points toward a PayPal checkout payment',
      file: 'card-rewards-redemption.gif',
      height: 640,
      still: 'card-rewards-redemption.png',
      width: 800,
    },
    {
      alt: 'Switching between PayPal balances in US dollars, British pounds, and Canadian dollars',
      file: 'multi-currency-wallet.gif',
      height: 1062,
      still: 'multi-currency-wallet.png',
      width: 1560,
    },
  ],
  right: [
    {
      alt: 'Three checkout buttons for PayPal, Pay Later, and PayPal Credit',
      file: 'paypal-checkout-buttons.png',
      height: 831,
      width: 1560,
    },
    {
      alt: 'PayPal Everywhere launch visual showing debit card management, automatic reload, and contactless payment',
      file: 'paypal-everywhere-launch.png',
      height: 680,
      width: 1200,
    },
    {
      alt: 'Plaid bank picker opened over PayPal checkout',
      file: 'plaid-checkout-sheet.png',
      height: 1880,
      width: 1120,
    },
    {
      alt: 'Opening the PayPal Credit Card application from checkout',
      file: 'paypal-credit-card-application.gif',
      height: 1430,
      narrowOnDesktop: true,
      still: 'paypal-credit-card-application.png',
      width: 744,
    },
    {
      alt: 'PayPal checkout splitting a payment between a Visa card and PayPal balance',
      file: 'split-payment.gif',
      height: 664,
      still: 'split-payment.png',
      width: 800,
    },
    {
      alt: 'Choosing Bitcoin or Ethereum as a payment method in PayPal checkout',
      file: 'pay-with-crypto.gif',
      height: 1058,
      still: 'pay-with-crypto.png',
      width: 1000,
    },
    {
      alt: 'Code editor suggesting completions for a typed checkout API',
      file: 'typed-api-autocomplete.gif',
      height: 1000,
      still: 'typed-api-autocomplete.png',
      width: 1744,
    },
  ],
  bottom: [
    {
      alt: 'Dashboard charts tracking the availability of BNPL checkout dependencies',
      file: 'bnpl-checkout-dependency-availability.png',
      height: 1830,
      width: 2924,
    },
    {
      alt: 'High CPU usage chart beside the corresponding Slack alert',
      file: 'high-cpu-monitor-and-slack.png',
      height: 900,
      width: 3064,
    },
    {
      alt: 'Side-by-side review of merchant branding on the PayPal checkout payment screen',
      file: 'modxo-branding-ryp-comparison.png',
      height: 2871,
      width: 5388,
    },
  ],
};
