import Movies from '../Movies/Movies';
import './SavedMovies.css';
export default function SavedMovies(props) {
  return <Movies {...props} savedOnly />;
}
