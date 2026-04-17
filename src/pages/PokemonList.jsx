import { useEffect, useRef } from "react";
import { usePokemonStore } from "../usePokemonStore";
import { Card, Button, Row, Col, Spin } from "antd";

const PokemonList = () => {
  const { pokemons, fetchPokemons, catchPokemon, loading } =
    usePokemonStore();

  const loaderRef = useRef(null);

  useEffect(() => {
    fetchPokemons();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !loading) {
        fetchPokemons();
      }
    });

    if (loaderRef.current) observer.observe(loaderRef.current);

    return () => observer.disconnect();
  }, [loading]);

  return (
    <>
      <Row gutter={[16, 16]}>
        {pokemons.map((p, i) => (
          <Col key={i} xs={24} sm={12} md={6}>
            <Card title={p.name} bordered>
              <Button onClick={() => catchPokemon(p)}>
                Catch
              </Button>
            </Card>
          </Col>
        ))}
      </Row>

      <div ref={loaderRef} style={{ height: 40 }} />

      {loading && <Spin />}
    </>
  );
};

export default PokemonList;