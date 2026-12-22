import Image from 'next/image';
import type { ReactNode } from 'react';

import {
  CompletionVisual,
  ProductFlowsVisual,
} from '@/components/case-study/bnpl-launch-visuals';
import { BnplLifecycleStages } from '@/components/case-study/bnpl-lifecycle-stages';
import { CodeSyntax } from '@/components/case-study/code-syntax';

const sharedContextExample = `const BNPLContext = createContext(null);

function BNPLProvider({ config, onComplete, onError, children }) {
  const [state, dispatch] = useReducer(integrationReducer, config);

  return (
    <BNPLContext.Provider value={{ state, dispatch, onComplete, onError }}>
      {children}
    </BNPLContext.Provider>
  );
}

function Checkout() {
  return (
    <BNPLProvider
      config={checkoutConfig}
      onComplete={handleApplicationComplete}
      onError={handleApplicationError}
    >
      <OfferSelector />
      <ContinueButton />
      <IframeLauncher />
    </BNPLProvider>
  );
}

function useBNPL() {
  return useContext(BNPLContext);
}`;

const preloadIframeExample = `function PreloadIframe() {
  const iframeRef = useRef(null);

  useEffect(() => {
    const doc = iframeRef.current.contentDocument;
    doc.open();
    doc.write(\`
      <!DOCTYPE html>
      <html>
        <body>
          <div id="bnpl-root"></div>
          <script src="/assets/bnpl-app.js"></script>
        </body>
      </html>
    \`);
    doc.close();
  }, []);

  return (
    <iframe
      ref={iframeRef}
      title="BNPL application"
      style={{ display: "none" }}
    />
  );
}`;

const checkoutInitializationExample = `const appWindow = iframeRef.current.contentWindow;

appWindow.checkoutBridge = {
  context: { session: checkoutSession, offer: selectedOffer, locale },
  onReady: () => setApplicationReady(true),
  onComplete: handleApplicationComplete,
  onError: handleApplicationError,
};

await appWindow.bnplApp.initialize();`;

const applicationInitializationExample = `window.bnplApp = {
  async initialize() {
    const { context, onReady } = window.checkoutBridge;

    await loadStylesAndLocalization(context.locale);
    renderApplication({ context, onReady });
  },
};`;

const headingClassName =
  'max-w-2xl scroll-mt-9 text-xl leading-tight font-medium tracking-[-0.035em] text-balance focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#657800] max-[560px]:text-lg dark:text-[#f0f0e9] dark:focus-visible:outline-[#c6ec39]';

const bodyClassName =
  'mt-5 max-w-2xl space-y-5 text-sm leading-6 text-[#55574f] max-[560px]:text-[0.8125rem] max-[560px]:leading-5 dark:text-[#b7b9af]';

export function BnplPlatformCaseStudy() {
  return (
    <article className="mx-auto w-full max-w-3xl px-10 pt-9 pb-28 max-[960px]:px-7 max-[560px]:px-5">
      <section aria-labelledby="context" className="pt-20 max-[760px]:pt-12">
        <h1 className={headingClassName} id="context" tabIndex={-1}>
          Buy Now, Pay Later at PayPal
        </h1>
        <div className={bodyClassName}>
          <p>
            PayPal offers a range of buy now, pay later (BNPL) products that
            form a major part of its business.
          </p>
          <Image
            alt="Illustrative checkout alongside embedded Pay in 4, Pay Monthly, and Pay in 30 Days applications sharing the BNPL platform"
            className="h-auto w-full rounded-[18px] bg-white"
            height={1824}
            sizes="(max-width: 760px) 100vw, 42rem"
            src="/images/case-studies/bnpl-platform-product-stack.webp"
            width={3040}
          />
        </div>
      </section>

      <CaseStudySection id="problem" title="Integration Challenges">
        <p>
          Making BNPL products available across checkout experiences introduced
          several integration challenges:
        </p>
        <ul className="list-disc space-y-4 pl-5 marker:text-[#168465] dark:marker:text-[#71d9b7]">
          <li>
            <strong>Multiple entry points to the same BNPL experience:</strong>{' '}
            Different checkout experiences needed access to the same BNPL
            capabilities through a scalable integration.
          </li>
          <li>
            <strong>Coupled development and releases:</strong> BNPL’s distinct
            UI, endpoints, and downstream services needed to evolve without
            requiring coordinated changes across checkout.
          </li>
          <li>
            <strong>Fragmented purchase journeys:</strong> Moving buyers between
            credit applications and checkout could disrupt context and
            complicate the return to payment.
          </li>
        </ul>
      </CaseStudySection>

      <CaseStudySection id="solution" title="A Scalable Iframe-Based Platform">
        <p>
          We built a scalable iframe-based integration that connected multiple
          checkout entry points to the same BNPL experience, allowed BNPL and
          checkout to evolve independently, and preserved a seamless checkout
          journey.
        </p>
        <figure>
          <div className="relative aspect-[2048/1230] overflow-hidden rounded-[18px] bg-white">
            <Image
              alt="Illustrative PayPal checkout alongside an embedded Pay Monthly application showing approved payment plans"
              className="object-contain"
              fill
              sizes="(max-width: 760px) 100vw, 42rem"
              src="/images/case-studies/bnpl-platform-checkout-hires.webp"
            />
          </div>
        </figure>
      </CaseStudySection>

      <CaseStudySection
        id="managing-integration-state"
        title="Managing Integration State"
      >
        <p>
          Each checkout entry point initialized a shared React provider with
          checkout configuration and callbacks for application outcomes and
          errors. The provider coordinated integration state and supported
          recovery across interruptions.
        </p>

        <p>
          <strong>Shared Context.</strong> React Context and hooks made checkout
          configuration, integration state, and outcome/error callbacks
          available to components using the integration.
        </p>
        <ImplementationDetails label="View shared context example">
          <p id="shared-context-description">
            Simplified JSX; types, reducer logic, and checkout handlers are
            omitted.
          </p>
          <CodeExample
            descriptionId="shared-context-description"
            label="Simplified BNPL provider and shared context example"
          >
            {sharedContextExample}
          </CodeExample>
        </ImplementationDetails>

        <p>
          <strong>Session Recovery.</strong> The provider persisted relevant
          integration state so checkout could recover after a refresh or
          authentication redirect.
        </p>
        <ul className="list-disc space-y-4 pl-5 marker:text-[#168465] dark:marker:text-[#71d9b7]">
          <li>
            <strong>Persist:</strong> Serialize integration state to{' '}
            <code>sessionStorage</code> after state updates, keyed by checkout
            session.
          </li>
          <li>
            <strong>Recover:</strong> Restore saved state with fresh checkout
            configuration, reset processing statuses, and resume previously
            requested launches.
          </li>
          <li>
            <strong>Fallback:</strong> Keep state in memory when storage is
            unavailable, starting fresh on reload.
          </li>
        </ul>
      </CaseStudySection>

      <CaseStudySection id="preload-and-launch" title="From Preload to Launch">
        <p>
          Four stages take the embedded application from hidden code to a
          visible financing experience.
        </p>
        <BnplLifecycleStages
          preloadExample={
            <ImplementationDetails label="View iframe implementation">
              <p id="preload-iframe-description">
                A simplified HTML shell loads the selected application’s bundle.
                The asset path is illustrative.
              </p>
              <CodeExample
                descriptionId="preload-iframe-description"
                label="Simplified hidden iframe preload example"
              >
                {preloadIframeExample}
              </CodeExample>
            </ImplementationDetails>
          }
          appStartExamples={
            <ImplementationDetails label="View app start examples">
              <p id="initialization-description">
                Simplified names illustrate the contract. Business logic and
                error handling are omitted.
              </p>
              <p className="mt-5 font-medium">Checkout side</p>
              <CodeExample
                descriptionId="initialization-description"
                label="Simplified checkout initialization example"
              >
                {checkoutInitializationExample}
              </CodeExample>
              <p className="mt-5 font-medium">BNPL application side</p>
              <CodeExample
                descriptionId="initialization-description"
                label="Simplified BNPL application initialization example"
              >
                {applicationInitializationExample}
              </CodeExample>
            </ImplementationDetails>
          }
        />
      </CaseStudySection>

      <CaseStudySection id="product-flows" title="Product-Specific Experiences">
        <p>
          Once initialized, the financing application used the selected offer
          and checkout details to choose the experience to display. Shared logic
          managed screens, application state, and requests to credit services.
          Product configuration defined the steps, form fields, and disclosures.
        </p>
        <ProductFlowsVisual />
      </CaseStudySection>

      <CaseStudySection id="completion" title="Returning Control to Checkout">
        <p>
          When the BNPL application ended, the integration returned its result
          and control to checkout. Checkout applied the outcome and retained
          responsibility for payment authorization.
        </p>
        <CompletionVisual />
      </CaseStudySection>

      <CaseStudySection id="impacts" title="Adoption and Scale">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-7 max-[560px]:grid-cols-1">
          <div className="border-t border-[#171814]/10 pt-5 dark:border-[#f0f0e9]/15">
            <dt className="text-xs font-medium tracking-[0.12em] text-[#777970] uppercase dark:text-[#989b91]">
              Adoption
            </dt>
            <dd className="mt-4">
              <span className="block text-4xl leading-none font-medium tracking-[-0.04em] text-[#168465] dark:text-[#71d9b7]">
                18
              </span>
              <span className="mt-3 block">
                BNPL products integrated through the scalable embedded platform.
              </span>
            </dd>
          </div>
          <div className="border-t border-[#171814]/10 pt-5 dark:border-[#f0f0e9]/15">
            <dt className="text-xs font-medium tracking-[0.12em] text-[#777970] uppercase dark:text-[#989b91]">
              Scale
            </dt>
            <dd className="mt-4">
              <span className="block text-4xl leading-none font-medium tracking-[-0.04em] text-[#168465] dark:text-[#71d9b7]">
                840K
              </span>
              <span className="mt-3 block">
                Applications supported per day.
              </span>
            </dd>
          </div>
        </dl>
      </CaseStudySection>
    </article>
  );
}

function ImplementationDetails({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  return (
    <details className="group rounded-xl border border-[#171814]/10 text-xs leading-6 dark:border-[#f0f0e9]/15">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-3 font-medium text-[#55574f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#657800] [&::-webkit-details-marker]:hidden dark:text-[#b7b9af] dark:focus-visible:outline-[#c6ec39]">
        {label}
        <span
          aria-hidden="true"
          className="text-lg transition-transform group-open:rotate-45 motion-reduce:transition-none"
        >
          +
        </span>
      </summary>
      <div className="min-w-0 px-4 pb-4">{children}</div>
    </details>
  );
}

function CodeExample({
  children,
  descriptionId,
  label,
}: {
  children: string;
  descriptionId: string;
  label: string;
}) {
  return (
    <pre
      aria-describedby={descriptionId}
      aria-label={label}
      className="mt-5 overflow-x-auto rounded-xl border border-neutral-200 bg-[#f5f5f5] p-5 font-mono text-xs leading-6 text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#657800] dark:border-neutral-700 dark:bg-[#1e1e1e] dark:text-[#d4d4d4] dark:focus-visible:outline-[#c6ec39]"
      tabIndex={0}
    >
      <code>
        <CodeSyntax language="tsx">{children}</CodeSyntax>
      </code>
    </pre>
  );
}

function CaseStudySection({
  children,
  id,
  title,
}: {
  children: ReactNode;
  id: string;
  title: string;
}) {
  return (
    <section aria-labelledby={id} className="mt-[3.75rem]">
      <h2 className={headingClassName} id={id} tabIndex={-1}>
        {title}
      </h2>
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}
