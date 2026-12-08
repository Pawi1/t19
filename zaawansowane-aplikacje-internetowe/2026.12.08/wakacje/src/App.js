import { useState } from 'react';
import './App.css';

const PLACES = {
  Bydgoszcz: { transport: 50, photo: 'bydgoszcz.png' },
  Gdansk: { transport: 80, photo: 'gdansk.png' },
  Malbork: { transport: 60, photo: 'malbork.png' },
};
const BREAKFAST = 60;
const DINNER = 120;

const INITIAL = {
  place: '',
  peopleCount: '',
  ownTransport: false,
  meal: '',
  notes: '',
  email: '',
};

function mealPrice(kind){
  if (kind === 'sniadania') return BREAKFAST;
  if (kind === 'pelne') return DINNER + 2 * BREAKFAST;
  return 0;
}

export default function App() {
  const [form, setForm] = useState(INITIAL);

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const people = parseInt(form.peopleCount, 10);
  const total = form.place && people > 0 && form.meal
    ? people *
      ((form.ownTransport ? 0 : PLACES[form.place].transport) +
        mealPrice(form.meal))
    : null;
  const invalidEmail = form.email !== '' && !form.email.includes('@');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      email: form.email,
      ownTransport: form.ownTransport,
      place: form.place,
      peopleCount: people,
      meal: form.meal,
      notes: form.notes,
    });
    alert(
      'Dziekujemy za zlozenie zamowienia, wszystkie informacje zostaly wyslane na adres: ' +
        form.email
    );
  };

  const meals = ['wlasne', 'sniadania', 'pelne'];

  return (
    <div className="App">
      <h1>Zapraszamy na wycieczke Twoich marzen</h1>
      <h2 className="orange">Prosze podac dane:</h2>

      <img
        className="photo"
        src={form.place ? PLACES[form.place].photo : 'zdjeciePodstawowe.png'}
        alt={form.place || 'mapa Polski'}
      />

      <form onSubmit={handleSubmit}>
        <p>
          miejsce prosze wybrac z listy:
          <select name="place" value={form.place} onChange={handleChange}>
            <option value="">---</option>
            {Object.keys(PLACES).map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </p>

        <p>
          ilość osob:
          <input name="peopleCount" type="number" value={form.peopleCount} onChange={handleChange} />
        </p>

        <p>
          prosze zaznaczyc w przypadku własnego transportu:
          <input name="ownTransport" type="checkbox" checked={form.ownTransport} onChange={handleChange} />
        </p>

        <p>prosze zaznaczyc sposob wyzywienia:</p>
        <ul>
          {meals.map((m) => (
            <li key={m}>
              {m}
              <input
                type="radio"
                name="meal"
                value={m}
                checked={form.meal === m}
                onChange={handleChange}
              />
            </li>
          ))}
        </ul>

        <p>Uwagi do organizatora:</p>
        <textarea name="notes" value={form.notes} onChange={handleChange} />

        <p>
          adres do wyslania oferty:
          <input name="email" type="text" value={form.email} onChange={handleChange} />
        </p>

        <button type="submit">wyślij zamówienie</button>
      </form>

      {form.place && form.peopleCount && <h2 className="purple">Dane do wysłania:</h2>}

      <ol className="summary">
        <li>miejscowość: {form.place || 'jeszcze nie wybrane'}</li>
        <li>ilość osob: {form.peopleCount || 'brak danych'}</li>
        <li>dojazd: {form.ownTransport ? 'wlasny' : 'organizator'}</li>
        <li>wyżywienie: {form.meal || 'jeszcze nie wybrane'}</li>
        <li>uwagi: {form.notes || 'nie ma uwag'}</li>
        <li>
          adres e-mail: {form.email || 'adres nie zostal podany'}
          {invalidEmail && <div className="error">błędny adres e-mail</div>}
        </li>
        <li>
          aktualna wartosc wycieczki: {total ?? 'brak danych do obliczenia'}
        </li>
      </ol>
    </div>
  );
}
