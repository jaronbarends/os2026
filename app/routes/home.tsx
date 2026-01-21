import type { Route } from "./+types/home";
import { Link } from "react-router";
import { events, type Event as EventData, type EventDay as EventDayType } from "~/data/schedule";
import EventDay from "~/components/EventDay";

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

  const sportsToShow: string[] = [
    // "Curling",
    // "Ice hockey",
    // "Snowboard",
    // "Figure skating",
    // "Opening Ceremony",
    // "Freestyle skiing",
    "Alpine skiing",
    // "Cross-country skiing",
    "Speed skating",
    // "Luge",
    // "Ski jumping",
    "Biathlon",
    "Short track speed skating",
    // "Nordic combined",
    // "Skeleton",
    // "Bobsleigh",
    // "Ski mountaineering",
    // "Closing Ceremony"
  ];

  const eventsToShow = events.filter(event => sportsToShow.includes(event.sport));
  const eventDays = getEventDays(eventsToShow);


  return (
    <div>
      <h1>Olympische Spelen 2026</h1>
      <nav>
        <ol>
          {eventDays.map((eventDay, idx) => <EventDay key={idx} {...{ eventDay }} />)}
          {/* {sports.map((sport) => (
            <li key={sport.id}>
              <Link to={`/sport/${sport.id}`}>
                Bekijk {sport.name}
              </Link>
            </li>
          ))} */}
        </ol>
      </nav>
    </div>
  );
}

function getEventDays(events: EventData[]): EventDayType[] {
  const eventDays = events.reduce<EventDayType[]>((acc, currEvent) => {
    const existingDay = acc.find(d => d.day === currEvent.day);

    if (existingDay) {
      existingDay.events.push(currEvent);
    } else {
      // Voeg een nieuwe dag toe als deze nog niet bestaat
      acc.push({
        day: currEvent.day,
        events: [currEvent]
      });
    }
    return acc;
  }, []);

  return eventDays;
}