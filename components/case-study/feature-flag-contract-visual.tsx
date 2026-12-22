import clsx from 'clsx';
import { CodeSyntax, CodeTokens, highlightTypeScript } from './code-syntax';

interface CodePart {
  code: string;
  added?: boolean;
}

interface FlagExample {
  name: string;
  parts: CodePart[];
  heading: string;
  details: string[];
  consumer: string;
}

const examples: FlagExample[] = [
  {
    name: 'flag',
    parts: [
      {
        code: `const showSummary = flag({
  key: "new-summary",
  name: "New summary",
  description: "Enable new summary",
  options: [false, true],
  defaultValue: false,
  decide: context => ({
    result: isEligible(context),
  }),
});`,
      },
    ],
    heading: 'Core functionality',
    details: [
      'Evaluate on demand and share decisions and in-flight evaluations within a request.',
      'Return configured defaults on errors and expose resolution, error, and debug callbacks.',
      'Preserve result types for synchronous and asynchronous decisions.',
    ],
    consumer: 'const enabled: boolean = showSummary();',
  },
  {
    name: 'elmoFlag',
    parts: [
      {
        code: `const showSummary = elmoFlag({
  key: "new-summary",
  defaultValue: false,`,
      },
      {
        added: true,
        code: `  evaluationGroup: "checkout",
  experimentName: "summary-layout",
  treatmentName: "A",`,
      },
      { code: '});' },
    ],
    heading: 'Adds to the core flag',
    details: ['Resolve a specific experiment treatment to a boolean.'],
    consumer: 'const enabled: boolean = showSummary();',
  },
  {
    name: 'rampFlag',
    parts: [
      {
        code: `const showSummary = rampFlag({
  key: "summary-variant",
  defaultValue: "A",`,
      },
      {
        added: true,
        code: `  evaluationGroup: "checkout",
  experimentName: "summary-layout",
  treatmentNames: ["A", "B"],`,
      },
      { code: '});' },
    ],
    heading: 'Adds to the core flag',
    details: [
      'Resolve named treatments with typed options and valid defaults.',
    ],
    consumer: 'const variant: "A" | "B" = showSummary();',
  },
];

async function ExampleCode({ parts }: { parts: CodePart[] }) {
  const lines = parts.flatMap(({ code, added }) =>
    code.split('\n').map((text) => ({ text, added })),
  );
  const highlighted = await highlightTypeScript(
    lines.map(({ text }) => text).join('\n'),
  );

  return (
    <pre className="min-w-0 font-mono text-xs leading-6 whitespace-pre-wrap [overflow-wrap:anywhere]">
      <code>
        {lines.map(({ text, added }, index) => (
          <span
            className={clsx(
              'block min-h-6 border-l-2 px-3',
              added
                ? 'border-neutral-400 bg-[#e8e8e8] dark:border-neutral-500 dark:bg-neutral-800'
                : 'border-transparent',
            )}
            key={index}
          >
            {text ? <CodeTokens tokens={highlighted[index]} /> : '\u00a0'}
            {index < lines.length - 1 ? '\n' : ''}
          </span>
        ))}
      </code>
    </pre>
  );
}

function ExampleCodePanel({ example }: { example: FlagExample }) {
  return (
    <div className="flex min-w-0 flex-col gap-3 overflow-hidden rounded-xl border border-neutral-200 bg-[#f5f5f5] py-3 text-black dark:border-neutral-700 dark:bg-[#1e1e1e] dark:text-[#d4d4d4]">
      <ExampleCode parts={example.parts} />
      <div className="mx-3 mt-auto space-y-2 border-t border-neutral-200 pt-3 dark:border-neutral-700">
        <pre className="font-mono text-xs leading-6 whitespace-pre-wrap [overflow-wrap:anywhere]">
          <code>
            <CodeSyntax>{example.consumer}</CodeSyntax>
          </code>
        </pre>
      </div>
    </div>
  );
}

function ExampleFunctionality({ example }: { example: FlagExample }) {
  return (
    <div className="space-y-3">
      <p className="font-medium text-[#30312d] dark:text-[#dedfd8]">
        {example.heading}
      </p>
      <ul className="list-disc space-y-2 pl-5 marker:text-[#171814] dark:marker:text-[#f0f0e9]">
        {example.details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>
    </div>
  );
}

export function FeatureFlagContractVisual() {
  const [core, ...adapters] = examples;

  return (
    <figure
      aria-label="The core flag and its experiment adapters"
      className="min-w-0 space-y-6"
    >
      <section aria-label="Core flag" className="space-y-4">
        <p>
          <strong className="text-[#30312d] dark:text-[#dedfd8]">
            <code>{core.name}()</code>:
          </strong>{' '}
          use custom application logic to decide whether a feature is available.
        </p>
        <div className="space-y-5">
          <ExampleCodePanel example={core} />
          <ExampleFunctionality example={core} />
        </div>
      </section>

      <div className="border-t border-[#171814]/10 pt-6 dark:border-[#f0f0e9]/15">
        <ul
          aria-label="Experiment flag adapters"
          className="grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))] gap-x-6 gap-y-4"
          role="list"
        >
          {adapters.map((example) => (
            <li
              className="row-span-3 grid min-w-0 grid-rows-subgrid"
              key={example.name}
            >
              <p className="font-medium text-[#30312d] dark:text-[#dedfd8]">
                <code>{example.name}()</code>
              </p>
              <ExampleCodePanel example={example} />
              <ExampleFunctionality example={example} />
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
