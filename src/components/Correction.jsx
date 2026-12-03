import Ko from './Ko.jsx'

function AnswerList({ title, items, koItems }) {
  if (!items?.length) return null
  return (
    <div className="mt-3">
      <p className="font-bold">{title}</p>
      <ul className="list-disc pl-5">
        {items.map((item, index) => (
          <li key={item}>{item}<Ko>{koItems?.[index]}</Ko></li>
        ))}
      </ul>
    </div>
  )
}

function Correction({ question, selectedId }) {
  const selected = question.reponses.find((answer) => answer.id === selectedId)
  const correct = question.reponses.find((answer) => answer.correcte)

  return (
    <div className={`rounded-xl p-5 text-sm leading-6 ${selected.correcte ? 'bg-[#eff7f1] text-[#365f49]' : 'bg-[#fff4f1] text-[#844c47]'}`}>
      <p className="font-bold">{selected.correcte ? 'Bonne réponse !' : 'Ce n’est pas la bonne réponse.'}</p>
      <p className="mt-2">Votre réponse : {selected.texte}<Ko>{selected.ko?.texte}</Ko></p>
      <p className="mt-2">{selected.explication}<Ko>{selected.ko?.explication}</Ko></p>
      {!selected.correcte && (
        <p className="mt-3">
          <strong>La bonne réponse : {correct.texte}</strong>
          <Ko className="font-bold">{correct.ko?.texte}</Ko>
          <span className="mt-1 block">{correct.explication}</span>
          <Ko>{correct.ko?.explication}</Ko>
        </p>
      )}
      <AnswerList title="Autres réponses acceptables dans la source :" items={question.autres_reponses_acceptables} koItems={question.ko?.autres_reponses_acceptables} />
      <AnswerList title="Réponse de la source originale :" items={question.reponse_source_originale} koItems={question.ko?.reponse_source_originale} />
    </div>
  )
}

export default Correction
