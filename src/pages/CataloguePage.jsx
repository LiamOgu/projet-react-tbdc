import FilmGrid from '../components/FilmGrid/FilmGrid';

function CataloguePage({
  films, isLoading, error,
  recherche, onRechercheChange,
  realisateur, onRealisateurChange, realisateurs,
  tri, onTriChange,
}) {
  return (
    <main>
      <h1>Catalogue</h1>

      <label htmlFor="recherche">Rechercher un film</label>
      <input
        id="recherche"
        type="search"
        value={recherche}
        onChange={(e) => onRechercheChange(e.target.value)}
      />

      <label htmlFor="realisateur">Réalisateur</label>
      <select
        id="realisateur"
        value={realisateur}
        onChange={(e) => onRealisateurChange(e.target.value)}
      >
        <option value="">Tous</option>
        {realisateurs.map((r) => (
          <option key={r} value={r}>{r}</option>
        ))}
      </select>

      <label htmlFor="tri">Trier par</label>
      <select id="tri" value={tri} onChange={(e) => onTriChange(e.target.value)}>
        <option value="titre">Titre</option>
        <option value="annee">Année de sortie</option>
      </select>

      <FilmGrid films={films} isLoading={isLoading} error={error} />
    </main>
  );
}

export default CataloguePage;
