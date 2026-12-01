import { useState } from 'react';
import Graph from './Graph';

const fields = ['a', 'b', 'c'];
const isNumber = v => /^-?\d+(\.\d+)?$/.test(v.trim());

export default function Calc() {
    const [values, setValues] = useState({ a: '', b: '', c: '' });
    const [error, setError] = useState('');
    const [result, setResult] = useState(null);

    function handleChange(e) {
        setValues({ ...values, [e.target.id]: e.target.value });
        setResult(null);
    }

    function handleBlur() {
        const wrong = fields.some(k => values[k].trim() !== '' && !isNumber(values[k]));
        setError(wrong ? 'Podano bledne dane, UWAGA: separator dziesietny to . (kropka)' : '');
    }

    function calculate() {
        setResult(null);
        if (!fields.every(k => isNumber(values[k]))) {
            setError('A jednak podane zostaly zle dane: tylko liczby, separator dziesietny to . (kropka)');
            return;
        }
        const [a, b, c] = fields.map(k => Number(values[k]));
        if (a === 0) {
            setError('To nie jest rownanie kwadratowe: a nie moze byc rowne 0');
            return;
        }
        setError('');
        const delta = b * b - 4 * a * c;
        let x = [];
        if (delta > 0) {
            x = [(-b - Math.sqrt(delta)) / (2 * a), (-b + Math.sqrt(delta)) / (2 * a)];
        } else if (delta === 0) {
            x = [-b / (2 * a)];
        }
        setResult({ delta, x });
    }

    const show = k => values[k] || '0';

    return (
        <div className="Calc">
            <div className="col">
                <h4><u>Przykladowe obliczenia</u></h4>
                {error && <p className="error">{error}</p>}
                {fields.map(k => (
                    <div key={k}>
                        <label htmlFor={k}>prosze podac {k}: </label>
                        <input id={k} value={values[k]} onChange={handleChange} onBlur={handleBlur} />
                    </div>
                ))}
                <hr />
                <h4>Rownanie o postaci:</h4>
                <p className="equation">{show('a')} x²+{show('b')}x+{show('c')}=0</p>
                <button onClick={calculate}>Oblicz</button>
                {result && (
                    <div className="result">
                        <p>delta={result.delta}</p>
                        {result.x.length === 0 && <p>brak rozwiazan</p>}
                        {result.x.length === 1 && <p>x0={result.x[0]}</p>}
                        {result.x.length === 2 && result.x.map((xi, i) => <p key={i}>x{i + 1}={xi}</p>)}
                    </div>
                )}
            </div>
            <div className="col">
                <h4><u>Interpretacja graficzna:</u></h4>
                {result && <Graph delta={result.delta} />}
            </div>
        </div>
    );
}
