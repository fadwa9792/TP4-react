function TodoItem({ tache, changerEtat, supprimerTache }) {
  return (
    <li>
      <input
        type="checkbox"
        checked={tache.terminee}
        onChange={() => changerEtat(tache.id)}
      />

      <span
        style={{
          textDecoration: tache.terminee ? 'line-through' : 'none',
          marginLeft: '9px',
          marginRight: '9px'
        }}
      >
        {tache.texte}
      </span>

<button
  style={{ background: '#ff4d4d', color: 'white' }}
  onClick={() => supprimerTache(tache.id)}
>
  ✖
</button>   </li>
  );
}

export default TodoItem;