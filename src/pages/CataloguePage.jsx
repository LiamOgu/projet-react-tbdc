import FilmGrid from '../components/FilmGrid/FilmGrid';

function CataloguePage({ films, isLoading, error }) {
  return (
    <main>
      <h1>Catalogue</h1>
      <FilmGrid films={films} isLoading={isLoading} error={error} />
    </main>
  );
}

export default CataloguePage;
