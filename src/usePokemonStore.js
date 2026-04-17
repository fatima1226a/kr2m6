import { create } from "zustand";

export const usePokemonStore = create((set, get) => ({
    
  pokemons: [],
  caught: [],
  page: 0,
  loading: false,

  fetchPokemons: async () => {
    const page = get().page;

    set({ loading: true });

    const res = await fetch(
      "https://pokeapi.co/api/v2/pokemon?limit=20&offset=${page * 20}"
    );

    const data = await res.json();

    set({
      pokemons: [...get().pokemons, ...data.results],
      page: page + 1,
      loading: false,
    });
  },

  catchPokemon: (pokemon) => {
    const caught = get().caught;

    const exists = caught.find((p) => p.name === pokemon.name);
    if (exists) return;

    set({ caught: [...caught, pokemon] });
  },

  

    arena: {
    first: null,
    second: null,
    winner: null,
    },

    setArena: (key, pokemon) => {
    set({
        arena: {
        ...get().arena,
        [key]: pokemon,
        },
    });
    },

    fight: () => {
    const { first, second } = get().arena;

    if (!first || !second) return;

    const score1 = Math.random(); // упрощение
    const score2 = Math.random();

    set({
        arena: {
        ...get().arena,
        winner: score1 > score2 ? first : second,
        },
    });
    },

}));
