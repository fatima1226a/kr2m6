import { usePokemonStore } from "../usePokemonStore";

export const Collection = () => {
  const { caught } = usePokemonStore();

  return (
    <div>
      <h2>My Pokemon</h2>

      {caught.map((p) => (
        <div key={p.name}>
          {p.name}
        </div>
      ))}
    </div>
  );
};

