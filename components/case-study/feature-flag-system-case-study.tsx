import { CodeSyntax } from '@/components/case-study/code-syntax';
import { FeatureFlagCatalogVisual } from '@/components/case-study/feature-flag-catalog-visual';
import { FeatureFlagContractVisual } from '@/components/case-study/feature-flag-contract-visual';
import { FlagInstrumentationVisual } from '@/components/case-study/flag-instrumentation-visual';
import { LocalExperimentEvaluationVisual } from '@/components/case-study/local-experiment-evaluation-visual';
import { RequestScopedDecisionsVisual } from '@/components/case-study/request-scoped-decisions-visual';

export function FeatureFlagSystemCaseStudy() {
  return (
    <article className="mx-auto w-full max-w-3xl px-10 pt-9 pb-28 max-[960px]:px-7 max-[560px]:px-5">
      <section aria-labelledby="context" className="pt-20 max-[760px]:pt-12">
        <h1
          className="max-w-2xl scroll-mt-9 text-xl leading-tight font-medium tracking-[-0.035em] text-balance focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#657800] max-[560px]:text-lg dark:text-[#f0f0e9] dark:focus-visible:outline-[#c6ec39]"
          id="context"
          tabIndex={-1}
        >
          Feature Flags at Checkout
        </h1>
        <div className="mt-5 max-w-2xl space-y-5 text-sm leading-6 text-[#55574f] max-[560px]:text-[0.8125rem] max-[560px]:leading-5 dark:text-[#b7b9af]">
          <p>
            A single PayPal Branded Checkout session can involve hundreds of
            feature flag evaluations. Feature flags support A/B testing to
            measure product changes and improve conversion, while enabling safe
            feature rollouts.
          </p>
        </div>
      </section>

      <section aria-labelledby="problem" className="mt-[3.75rem]">
        <h2
          className="max-w-2xl scroll-mt-9 text-xl leading-tight font-medium tracking-[-0.035em] text-balance focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#657800] max-[560px]:text-lg dark:text-[#f0f0e9] dark:focus-visible:outline-[#c6ec39]"
          id="problem"
          tabIndex={-1}
        >
          Evaluation Challenges
        </h2>
        <div className="mt-5 max-w-2xl text-sm leading-6 text-[#55574f] max-[560px]:text-[0.8125rem] max-[560px]:leading-5 dark:text-[#b7b9af]">
          <p>
            Running these evaluations at checkout scale introduced several
            technical and operational challenges:
          </p>
          <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-[#168465] dark:marker:text-[#71d9b7]">
            <li>
              <strong className="font-bold">
                Performance and reliability:
              </strong>{' '}
              Experiment lookups could delay checkout rendering and expose it to
              downstream service slowdowns or outages.
            </li>
            <li>
              <strong className="font-bold">Implementation complexity:</strong>{' '}
              Asynchronous flag checks complicated data fetching, component
              rendering, and experiment integration.
            </li>
            <li>
              <strong className="font-bold">Decision consistency:</strong>{' '}
              Components needed to share the same flag decision within a request
              and avoid repeated evaluation.
            </li>
            <li>
              <strong className="font-bold">
                Instrumentation and attribution:
              </strong>{' '}
              Analytics needed to connect flag resolution outcomes with
              conversion and performance metrics.
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="solution" className="mt-[3.75rem]">
        <h2
          className="max-w-2xl scroll-mt-9 text-xl leading-tight font-medium tracking-[-0.035em] text-balance focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#657800] max-[560px]:text-lg dark:text-[#f0f0e9] dark:focus-visible:outline-[#c6ec39]"
          id="solution"
          tabIndex={-1}
        >
          A Shared Feature Flag Platform
        </h2>
        <div className="mt-5 max-w-2xl space-y-5 text-sm leading-6 text-[#55574f] max-[560px]:text-[0.8125rem] max-[560px]:leading-5 dark:text-[#b7b9af]">
          <p>
            The shared feature flag platform standardized flag definitions,
            evaluation, and instrumentation across checkout. An in-memory
            experiment evaluator built on this foundation to reduce network
            dependencies and simplify server rendering.
          </p>
        </div>
      </section>

      <section aria-labelledby="shared-flag-contract" className="mt-[3.75rem]">
        <h2
          className="max-w-2xl scroll-mt-9 text-xl leading-tight font-medium tracking-[-0.035em] text-balance focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#657800] max-[560px]:text-lg dark:text-[#f0f0e9] dark:focus-visible:outline-[#c6ec39]"
          id="shared-flag-contract"
          tabIndex={-1}
        >
          A Typed Flag Contract
        </h2>
        <div className="mt-5 max-w-2xl space-y-5 text-sm leading-6 text-[#55574f] max-[560px]:text-[0.8125rem] max-[560px]:leading-5 dark:text-[#b7b9af]">
          <p>
            A shared, typed flag contract in TypeScript standardized how
            engineers integrated feature decisions.
          </p>
          <p>
            I designed a typed{' '}
            <strong className="font-bold">adapter pattern</strong> to support
            multiple feature flag use cases through a shared contract.
          </p>
          <FeatureFlagContractVisual />
          <p>
            The same definitions also generated a typed flag catalog, supporting
            experiment-rule preloading, developer tooling, and type-safe test
            overrides.
          </p>
          <FeatureFlagCatalogVisual />
        </div>
      </section>

      <section
        aria-labelledby="request-scoped-decisions"
        className="mt-[3.75rem]"
      >
        <h2
          className="max-w-2xl scroll-mt-9 text-xl leading-tight font-medium tracking-[-0.035em] text-balance focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#657800] max-[560px]:text-lg dark:text-[#f0f0e9] dark:focus-visible:outline-[#c6ec39]"
          id="request-scoped-decisions"
          tabIndex={-1}
        >
          Request-Scoped Decisions
        </h2>
        <div className="mt-5 max-w-2xl space-y-5 text-sm leading-6 text-[#55574f] max-[560px]:text-[0.8125rem] max-[560px]:leading-5 dark:text-[#b7b9af]">
          <p>
            A <strong className="font-bold">request-scoped cache</strong> let
            different parts of the codebase reuse the same flag decision within
            one server request.
          </p>
          <RequestScopedDecisionsVisual />
          <ol className="list-decimal space-y-3 pl-5 marker:text-[#168465] dark:marker:text-[#71d9b7]">
            <li>
              <strong className="font-bold">A request arrives.</strong>{' '}
              Middleware opens a dedicated decision store for that request.
              Other requests receive their own, keeping decisions separate.
              <pre
                aria-label="Pseudocode: create a store for each request"
                className="mt-3 rounded-xl border border-neutral-200 bg-[#f5f5f5] px-4 py-3 font-mono text-xs leading-6 text-black whitespace-pre-wrap [overflow-wrap:anywhere] dark:border-neutral-700 dark:bg-[#1e1e1e] dark:text-[#d4d4d4]"
              >
                <code>
                  <CodeSyntax>{`const stores = new AsyncLocalStorage();

// In request middleware
stores.run({
  context: { request },
  cache: new Map(),
}, next);`}</CodeSyntax>
                </code>
              </pre>
            </li>
            <li>
              <strong className="font-bold">
                Work moves through the codebase.
              </strong>{' '}
              <code>AsyncLocalStorage</code> keeps that store accessible across
              middleware, rendering, and asynchronous work, without each
              function having to pass it along.
              <pre
                aria-label="Pseudocode: access the current request's store"
                className="mt-3 rounded-xl border border-neutral-200 bg-[#f5f5f5] px-4 py-3 font-mono text-xs leading-6 text-black whitespace-pre-wrap [overflow-wrap:anywhere] dark:border-neutral-700 dark:bg-[#1e1e1e] dark:text-[#d4d4d4]"
              >
                <code>
                  <CodeSyntax>{`// Inside a flag call, wherever it happens
const { cache, context } = stores.getStore();
// Same request → same store`}</CodeSyntax>
                </code>
              </pre>
            </li>
            <li>
              <strong className="font-bold">
                Different callers ask the same question.
              </strong>{' '}
              The first flag check starts an evaluation. For an asynchronous
              flag, it caches the pending promise immediately, before waiting
              for the result. Concurrent callers find that promise and wait for
              the same evaluation, preventing duplicate work. Once it resolves,
              they all receive the same decision.
              <pre
                aria-label="Pseudocode: reuse a decision or pending evaluation"
                className="mt-3 rounded-xl border border-neutral-200 bg-[#f5f5f5] px-4 py-3 font-mono text-xs leading-6 text-black whitespace-pre-wrap [overflow-wrap:anywhere] dark:border-neutral-700 dark:bg-[#1e1e1e] dark:text-[#d4d4d4]"
              >
                <code>
                  <CodeSyntax>{`// Inside the shared flag function
if (!cache.has(flag.key)) {
  const decision = flag.decide(context);
  cache.set(flag.key, decision); // Save the promise immediately
}

const sharedDecision = cache.get(flag.key);

if (isPromiseLike(sharedDecision)) {
  // Every caller waits for the same evaluation
  return sharedDecision.then(value => value.result);
}

return sharedDecision.result; // Synchronous flag`}</CodeSyntax>
                </code>
              </pre>
              <pre
                aria-label="Pseudocode: two concurrent calls share one evaluation"
                className="mt-3 rounded-xl border border-neutral-200 bg-[#f5f5f5] px-4 py-3 font-mono text-xs leading-6 text-black whitespace-pre-wrap [overflow-wrap:anywhere] dark:border-neutral-700 dark:bg-[#1e1e1e] dark:text-[#d4d4d4]"
              >
                <code>
                  <CodeSyntax>{`// Same request: two calls, one evaluation
const [a, b] = await Promise.all([
  showSummary(),
  showSummary(),
]);
// Both receive the same result`}</CodeSyntax>
                </code>
              </pre>
            </li>
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="local-experiment-evaluation"
        className="mt-[3.75rem]"
      >
        <h2
          className="max-w-2xl scroll-mt-9 text-xl leading-tight font-medium tracking-[-0.035em] text-balance focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#657800] max-[560px]:text-lg dark:text-[#f0f0e9] dark:focus-visible:outline-[#c6ec39]"
          id="local-experiment-evaluation"
          tabIndex={-1}
        >
          Local Experiment Evaluation
        </h2>
        <div className="mt-5 max-w-2xl space-y-5 text-sm leading-6 text-[#55574f] max-[560px]:text-[0.8125rem] max-[560px]:leading-5 dark:text-[#b7b9af]">
          <p>
            A{' '}
            <strong className="font-bold">shared experiment rules cache</strong>{' '}
            let the application evaluate experiments locally, reducing rendering
            delays and dependence on downstream services.
          </p>
          <LocalExperimentEvaluationVisual />
          <ol className="list-decimal space-y-3 pl-5 marker:text-[#168465] dark:marker:text-[#71d9b7]">
            <li>
              <strong className="font-bold">
                Prepare before requests arrive.
              </strong>{' '}
              The generated flag catalog identified the experiment rules to
              preload. The server organized them into indexed lookups, ready to
              reuse across requests.
              <pre
                aria-label="Pseudocode: preload and index experiment rules"
                className="mt-3 rounded-xl border border-neutral-200 bg-[#f5f5f5] px-4 py-3 font-mono text-xs leading-6 text-black whitespace-pre-wrap [overflow-wrap:anywhere] dark:border-neutral-700 dark:bg-[#1e1e1e] dark:text-[#d4d4d4]"
              >
                <code>
                  <CodeSyntax>{`// During server initialization
const experiments = experimentsFrom(flagCatalog);
const metadata = await fetchRules(experiments);
rulesCache = indexRules(metadata);`}</CodeSyntax>
                </code>
              </pre>
            </li>
            <li>
              <strong className="font-bold">A request needs a decision.</strong>{' '}
              The local evaluator checked the buyer and checkout context against
              cached rules to determine eligibility and treatment. Missing rules
              returned the flag’s default and triggered a background refresh,
              keeping rendering synchronous.
              <pre
                aria-label="Pseudocode: evaluate with cached rules and request context"
                className="mt-3 rounded-xl border border-neutral-200 bg-[#f5f5f5] px-4 py-3 font-mono text-xs leading-6 text-black whitespace-pre-wrap [overflow-wrap:anywhere] dark:border-neutral-700 dark:bg-[#1e1e1e] dark:text-[#d4d4d4]"
              >
                <code>
                  <CodeSyntax>{`const rules = rulesCache.get(flag.experiment);

if (!rules) {
  logCacheMiss(flag);
  refreshInBackground();
  return flag.defaultValue;
}

return evaluateLocally(rules, requestContext);`}</CodeSyntax>
                </code>
              </pre>
            </li>
            <li>
              <strong className="font-bold">Rules refresh periodically.</strong>{' '}
              Each server instance periodically fetched updated experiment rules
              in the background, replacing its cache only after a successful
              fetch. If the experiment service was unavailable, the server kept
              its existing rules and continued evaluating requests locally.
              <pre
                aria-label="Pseudocode: retain existing rules when a refresh fails"
                className="mt-3 rounded-xl border border-neutral-200 bg-[#f5f5f5] px-4 py-3 font-mono text-xs leading-6 text-black whitespace-pre-wrap [overflow-wrap:anywhere] dark:border-neutral-700 dark:bg-[#1e1e1e] dark:text-[#d4d4d4]"
              >
                <code>
                  <CodeSyntax>{`// Each server instance runs this periodically
try {
  const updated = await fetchRules(experiments);
  rulesCache = indexRules(updated);
} catch (error) {
  logRefreshFailure(error); // Keep existing rules
}`}</CodeSyntax>
                </code>
              </pre>
            </li>
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="consistent-instrumentation"
        className="mt-[3.75rem]"
      >
        <h2
          className="max-w-2xl scroll-mt-9 text-xl leading-tight font-medium tracking-[-0.035em] text-balance focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#657800] max-[560px]:text-lg dark:text-[#f0f0e9] dark:focus-visible:outline-[#c6ec39]"
          id="consistent-instrumentation"
          tabIndex={-1}
        >
          Consistent Instrumentation
        </h2>
        <div className="mt-5 max-w-2xl space-y-5 text-sm leading-6 text-[#55574f] max-[560px]:text-[0.8125rem] max-[560px]:leading-5 dark:text-[#b7b9af]">
          <p>
            <strong className="font-bold">Shared decision callbacks</strong>{' '}
            standardized flag telemetry so teams could monitor failures and
            connect experiment assignments with conversion and performance
            metrics.
          </p>
          <FlagInstrumentationVisual />
          <ol className="list-decimal space-y-3 pl-5 marker:text-[#168465] dark:marker:text-[#71d9b7]">
            <li>
              <strong className="font-bold">A flag resolves.</strong> One shared
              callback reported the flag, its decision, and any ineligibility
              reason.
              <pre
                aria-label="Pseudocode: report a flag decision with experiment attribution"
                className="mt-3 rounded-xl border border-neutral-200 bg-[#f5f5f5] px-4 py-3 font-mono text-xs leading-6 text-black whitespace-pre-wrap [overflow-wrap:anywhere] dark:border-neutral-700 dark:bg-[#1e1e1e] dark:text-[#d4d4d4]"
              >
                <code>
                  <CodeSyntax>{`// Shared resolution callback
onResolve(flag, decision) {
  emitDecision({
    flag: flag.key,
    value: decision.result,
    reason: decision.ineligibilityReason,
    ...experimentAttribution(decision),
  });
}`}</CodeSyntax>
                </code>
              </pre>
            </li>
            <li>
              <strong className="font-bold">An evaluation fails.</strong> A
              common error callback recorded the failure for monitoring, while
              the flag returned its configured default so callers could
              continue.
              <pre
                aria-label="Pseudocode: report an evaluation failure and return the configured default"
                className="mt-3 rounded-xl border border-neutral-200 bg-[#f5f5f5] px-4 py-3 font-mono text-xs leading-6 text-black whitespace-pre-wrap [overflow-wrap:anywhere] dark:border-neutral-700 dark:bg-[#1e1e1e] dark:text-[#d4d4d4]"
              >
                <code>
                  <CodeSyntax>{`// Shared failure handling
onError(flag, error);
return flag.defaultValue;`}</CodeSyntax>
                </code>
              </pre>
            </li>
            <li>
              <strong className="font-bold">
                The same flag is read again.
              </strong>{' '}
              Resolution telemetry belonged to the evaluation, not every caller.
              Later reads from the request cache reused the decision without
              emitting another resolution event.
              <pre
                aria-label="Pseudocode: reuse a cached decision without repeating resolution telemetry"
                className="mt-3 rounded-xl border border-neutral-200 bg-[#f5f5f5] px-4 py-3 font-mono text-xs leading-6 text-black whitespace-pre-wrap [overflow-wrap:anywhere] dark:border-neutral-700 dark:bg-[#1e1e1e] dark:text-[#d4d4d4]"
              >
                <code>
                  <CodeSyntax>{`if (cache.has(flag.key)) {
  // No new onResolve event
  return readCachedDecision(flag.key);
}

// Only a fresh evaluation triggers onResolve`}</CodeSyntax>
                </code>
              </pre>
            </li>
          </ol>
        </div>
      </section>

      <section aria-labelledby="impacts" className="mt-[3.75rem]">
        <h2
          className="max-w-2xl scroll-mt-9 text-xl leading-tight font-medium tracking-[-0.035em] text-balance focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#657800] max-[560px]:text-lg dark:text-[#f0f0e9] dark:focus-visible:outline-[#c6ec39]"
          id="impacts"
          tabIndex={-1}
        >
          Faster, Simpler Checkout
        </h2>
        <ul className="mt-5 max-w-2xl list-disc space-y-3 pl-5 text-sm leading-6 text-[#55574f] marker:text-[#168465] max-[560px]:text-[0.8125rem] max-[560px]:leading-5 dark:text-[#b7b9af] dark:marker:text-[#71d9b7]">
          <li>
            Reduced time to first byte by{' '}
            <strong className="font-bold">141 ms</strong>.
          </li>
          <li>
            Reduced largest contentful paint by{' '}
            <strong className="font-bold">184 ms</strong>.
          </li>
          <li>
            Reduced calls to the downstream experimentation platform by{' '}
            <strong className="font-bold">93%</strong>.
          </li>
          <li>
            Removed{' '}
            <strong className="font-bold">
              more than 150 <code>async</code>/<code>await</code> points
            </strong>{' '}
            from the application, simplifying server-rendering code.
          </li>
        </ul>
      </section>
    </article>
  );
}
