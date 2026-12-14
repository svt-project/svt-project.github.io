import type { Exercise, GuideGroup, GuideSection } from './guide-model.ts';
import { useState, useEffect } from 'react';
import { GuideContents, LinkedHeading } from './GuideNavigation.tsx';
import { appendix } from './Appendix.tsx';
import { recipeNotes } from './RecipeNotes.tsx';
import { LivePreview } from './LivePreview.tsx';

function SourceExcerpt({ id, snippet }: Pick<Exercise, 'id' | 'snippet'>) {
  return (
    <div className="source">
      <div>
        <strong>SVT excerpt</strong>
        <a href={`recipes/${id}.svg`} download>
          Download template
        </a>
      </div>
      <pre>
        <code>
          {snippet.map(([text, style], index) =>
            text === null ? (
              <span key={index} aria-hidden="true" data-source-layout={style} />
            ) : style ? (
              <span className={style} key={index}>
                {text}
              </span>
            ) : (
              text
            ),
          )}
        </code>
      </pre>
    </div>
  );
}

function RecipeParagraph({ children, className }: { children: string; className?: string }) {
  return (
    <p className={className}>
      {children
        .split(/`([^`\n]+)`/u)
        .map((part, index) => (index % 2 === 1 ? <code key={index}>{part}</code> : part))}
    </p>
  );
}

function GuideExercise({ exercise, worker }: { exercise: Exercise; worker: Worker | null }) {
  const { id, note, lesson, snippet, footnote } = exercise;
  const extra = footnote && recipeNotes[footnote];
  return (
    <>
      <RecipeParagraph>{note}</RecipeParagraph>
      <LivePreview exercise={exercise} worker={worker} />
      <RecipeParagraph className="lesson">{lesson}</RecipeParagraph>
      {extra && (
        <details className="recipe-note">
          <summary>{extra.title}</summary>
          {extra.content}
        </details>
      )}
      <SourceExcerpt id={id} snippet={snippet} />
    </>
  );
}

export function Guide({ groups }: { groups: readonly GuideGroup[] }) {
  const [worker, setWorker] = useState<Worker | null>(null);
  useEffect(() => {
    const instance = new Worker(new URL('./worker.js', document.baseURI), { type: 'module' });
    setWorker(instance);
    return () => instance.terminate();
  }, []);
  const sections: GuideSection[] = [
    {
      id: 'overview',
      title: 'Overview',
      intro: (
        <>
          <p className="intro">
            SVT makes text, colors, and images editable through named inputs. This guide shows how to
            pair those inputs with built-in SVG features so labels stay centered as they grow and
            replacement images fit their frames.
          </p>
          <noscript>
            Enable JavaScript to edit the live specimens. Each template and its authored preview are
            available below.
          </noscript>
        </>
      ),
      entries: [],
    },
    ...groups.map(({ name, exercises }) => ({
      id: name.toLowerCase(),
      title: name,
      entries: exercises,
    })),
    appendix,
  ];

  return (
    <div className="layout wrap">
      <GuideContents sections={sections} />
      <main id="main">
        <h1>Authoring Guide</h1>
        {sections.map(({ id, title, intro, entries }) => (
          <section key={id} aria-labelledby={id}>
            <LinkedHeading as="h2" id={id} title={title} interactive={!!worker} />
            {intro}
            {entries.map((entry) => (
              <article key={entry.id} data-exercise={'snippet' in entry ? entry.id : undefined}>
                <LinkedHeading as="h3" id={entry.id} title={entry.title} interactive={!!worker} />
                {'content' in entry ? entry.content : <GuideExercise exercise={entry} worker={worker} />}
              </article>
            ))}
          </section>
        ))}
      </main>
    </div>
  );
}
