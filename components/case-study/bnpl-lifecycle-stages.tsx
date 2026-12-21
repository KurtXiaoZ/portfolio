import Image from 'next/image';
import type { ReactNode } from 'react';

import styles from './bnpl-lifecycle-stages.module.css';

const stages = [
  {
    name: 'Preload',
    description:
      'Mount a hidden, same-origin iframe and load the embedded application’s code. The buyer stays in checkout.',
    image: 'preload',
    imageAlt:
      'Checkout stays visible while a hidden iframe loads the embedded application’s code. The application has not started yet.',
  },
  {
    name: 'App Start',
    description:
      'Supply checkout context and invoke the app’s initialize() function. It loads styles and localization, mounts, and starts data work.',
    image: 'app-start',
    imageAlt:
      'Checkout stays visible while it supplies context and starts the hidden application, which loads styles and localization, mounts, and begins data requests. Mounted does not mean ready.',
  },
  {
    name: 'Readiness',
    description:
      'The application reports that its first screen is interactive. That signal alone does not reveal the iframe.',
    image: 'readiness',
    imageAlt:
      'Checkout stays visible while the embedded Pay Monthly application has its contact-information screen ready. The iframe remains hidden until launch.',
  },
  {
    name: 'Launch',
    description:
      'Checkout reveals the application when its first screen is ready and the buyer has clicked Continue. An earlier click is remembered while checkout shows a loading indicator.',
    image: 'launch',
    imageAlt:
      'The buyer now sees the embedded Pay Monthly contact-information screen because its first screen is ready and Continue has been requested. The iframe is visible.',
  },
] as const;

interface BnplLifecycleStagesProps {
  preloadExample: ReactNode;
  appStartExamples: ReactNode;
}

export function BnplLifecycleStages({
  preloadExample,
  appStartExamples,
}: BnplLifecycleStagesProps) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-[3%] px-[3.25%] pb-3 text-center text-xs font-medium text-[#777970] dark:text-[#989b91]">
        <span>Buyer Sees</span>
        <span>Embedded Application</span>
      </div>
      <ol
        aria-label="BNPL application lifecycle"
        className="list-none divide-y divide-[#171814]/10 border-t border-[#171814]/10 dark:divide-[#f0f0e9]/15 dark:border-[#f0f0e9]/15"
        role="list"
      >
        {stages.map((stage) => (
          <li className="min-w-0 space-y-4 py-6 last:pb-0" key={stage.name}>
            <strong className="font-medium text-[#30312d] dark:text-[#dedfd8]">
              {stage.name}
            </strong>
            <p>{stage.description}</p>
            <figure
              aria-label={stage.imageAlt}
              className="grid grid-cols-2 items-start gap-[3%] px-[3.25%]"
            >
              <div className={styles.panel}>
                <Image
                  alt=""
                  className={styles.buyerImage}
                  height={2778}
                  src={`/images/case-studies/bnpl-lifecycle-${stage.image}.webp`}
                  unoptimized
                  width={3222}
                />
              </div>
              {stage.image === 'launch' ? (
                <div
                  className={`${styles.panel} grid place-items-center border border-[#168465] bg-white px-2 text-center text-sm text-[#30312d] max-[560px]:text-[0.6875rem]`}
                >
                  Visible in checkout
                </div>
              ) : (
                <div className={styles.panel}>
                  <Image
                    alt=""
                    className={styles.applicationImage}
                    height={2778}
                    src={`/images/case-studies/bnpl-lifecycle-${stage.image}.webp`}
                    unoptimized
                    width={3222}
                  />
                </div>
              )}
            </figure>
            {stage.image === 'preload' && preloadExample}
            {stage.image === 'app-start' && appStartExamples}
          </li>
        ))}
      </ol>
    </div>
  );
}
