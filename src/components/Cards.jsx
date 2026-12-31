

export const Cards = ({ items }) => <div className="grid3">{items.map(([a, b]) => <div className="box" key={a}><h3 className="font-bold mb-2">{a}</h3><p>{b}</p></div>)}</div>;
