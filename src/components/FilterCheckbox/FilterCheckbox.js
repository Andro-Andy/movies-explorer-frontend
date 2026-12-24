import './FilterCheckbox.css';
export default function FilterCheckbox({ checked, onChange }) {
  return (
    <label className="checkbox">
      <input className="checkbox__input" type="checkbox" checked={checked} onChange={event => onChange(event.target.checked)} />
      <span className="checkbox__capture">Короткометражки (до 40 минут)</span>
    </label>
  );
}
