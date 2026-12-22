const QUESTIONS = [
  ["Which files can I upload?", "PDF and CSV statements."],
  ["My bank locks its PDFs. Will that work?", "Yes. Enter the password when you upload. It is used to open the file and is not stored."],
  ["Are long statements read in full?", "CSV files are. For PDFs, only about the first 10,000 characters of text are read today, so upload long statements in parts."],
  ["What does it remember?", "What you tell the chat, such as savings goals, so later answers can take it into account."],
  ["Is this financial advice?", "No. It summarises your own transactions and suggests things to look at."],
];

export default function Faq() {
  return (
    <section aria-labelledby="faq-title" className="mt-24">
      <h2 id="faq-title" className="faq-title">Questions people ask</h2>
      {QUESTIONS.map(([question, answer]) => (
        <details key={question} className="faq-item">
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </section>
  );
}
