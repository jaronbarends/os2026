import type { Route } from "./+types/home";
import { Link } from "react-router";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "OS 2026" },
    { name: "description", content: "OS 2026 schedule" },
  ];
}

export default function Home() {
  const sports = [
    { id: "atletiek", name: "Atletiek" },
    { id: "zwemmen", name: "Zwemmen" }
  ];

  return (
    <div>
      <h1>Olympische Spelen 2026</h1>
      <nav>
        <ul>
          {sports.map((sport) => (
            <li key={sport.id}>
              <Link to={`/sport/${sport.id}`}>
                Bekijk {sport.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
