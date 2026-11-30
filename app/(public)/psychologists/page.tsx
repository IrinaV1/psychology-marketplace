import css from './Psychologists.module.css';

import PsychologistsClient from './PsychologistsClient';

export default function PsychologistsPage() {
  return (
    <main className={css.main}>
      <div className="container">
        <PsychologistsClient />
      </div>
    </main>
  );
}
