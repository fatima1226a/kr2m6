import { Select, Button, Card } from "antd";
import { usePokemonStore } from "../usePokemonStore"

export const Arena = () => {
  const { caught, arena, setArena, fight } = usePokemonStore()
  return (
    <Card title="Battle Arena">
      <Select
        placeholder="Pokemon 1"
        style={{ width: "100%", marginBottom: 10 }}
        onChange={(val) =>
          setArena(
            "first",
            caught.find((p) => p.name === val)
          )
        }
        options={caught.map((p) => ({
          value: p.name,
          label: p.name,
        }))}
      />

      <Select
        placeholder="Pokemon 2"
        style={{ width: "100%", marginBottom: 10 }}
        onChange={(val) =>
          setArena(
            "second",
            caught.find((p) => p.name === val)
          )
        }
        options={caught.map((p) => ({
          value: p.name,
          label: p.name,
        }))}
      />

      <Button type="primary" onClick={fight}>
        Fight
      </Button>

      {arena.winner && (
        <h3>Winner: {arena.winner.name}</h3>
      )}
    </Card>
  );
};