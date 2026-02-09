import type { Route } from "./+types/home";
import { events, getAllSports, type Event as EventData, type EventDay as EventDayType } from "~/data/schedule";
import EventDay from "~/components/EventDay";
import SportsSelector from '~/components/SportsSelector';
import { useSearchParams } from 'react-router';

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "OS 2026" },
    { name: "description", content: "OS 2026 schedule" },
  ];
}

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currSport = searchParams.get('sport') ?? '';
  const favoriteSports: string[] = [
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
  const sportsToShow = currSport
    ? currSport === 'default'
      ? favoriteSports
      : [currSport]
    : getAllSports()

  const eventsToShow = events.filter(event => sportsToShow.includes(event.sport));
  const eventDays = getEventDays(eventsToShow);
  const isSingleSport = sportsToShow.length === 1;

  return (
    <div>
      <SportsSelector {...{ isSingleSport }} />
      <ol>
        {eventDays.map((eventDay, idx) => <EventDay key={idx} {...{ eventDay, isSingleSport }} />)}
      </ol>
    </div>
  );
}

function getEventDays(events: EventData[]): EventDayType[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayTimestamp = today.getTime();

  const eventDays = events.reduce<EventDayType[]>((acc, currEvent) => {
    const dayAlreadyExists = acc.find(d => d.day === currEvent.day);
    const dayTimestamp = new Date(currEvent.dayTimestamp).getTime();

    if (dayAlreadyExists) {
      dayAlreadyExists.events.push(currEvent);
    } else if (dayTimestamp >= todayTimestamp) {
      // Voeg een nieuwe dag toe als deze nog niet bestaat
      acc.push({
        day: currEvent.day,
        dayTimestamp: currEvent.dayTimestamp,
        events: [currEvent]
      });
    }
    return acc;
  }, []);

  return eventDays;
}
