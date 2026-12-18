type Question = { question: string; answer: string };

/** Native disclosures keep every answer in the initial HTML and work before hydration. */
export default function FaqList({ items, openFirst = false }: { items: readonly Question[]; openFirst?: boolean }) {
  return (
    <div className="faq-list">
      {items.map(({ question, answer }, index) => (
        <details className="faq-item" key={question} open={openFirst && index === 0}>
          <summary>
            <h3>{question}</h3>
          </summary>
          <div className="faq-answer"><p>{answer}</p></div>
        </details>
      ))}
    </div>
  );
}
