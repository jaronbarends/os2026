import type { Route } from "./+types/sport-detail";

// De params worden getypeerd op basis van de route definitie (:id)
export default function SportDetail({ params }: Route.ComponentProps) {
  return (
    <section>
      <h2>Details voor sport: {params.id}</h2>
      <p>Hier komt de content voor de sport-ID: <strong>{params.id}</strong></p>
    </section>
  );
}