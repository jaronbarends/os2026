import { type EventDay } from "~/data/schedule";
import Event from "~/components/Event";

import styles from './EventDay.module.css'

export default function EventDay({ eventDay }: { eventDay: EventDay }) {
  const day = new Date(eventDay.dayTimestamp);
  const [dayNumber, weekday] = formatDate(day);

  return (
    <li className={styles.component}>
      <h2 className={styles.dayHeading}>
        <span className={styles.weekday}>{weekday}</span>
        <span className={styles.dayNumber}>{dayNumber}</span>
      </h2>
      <ol className={styles.eventsList}>
        {eventDay.events.map((event, idx) => <Event key={idx} {...{ event }} />
        )}
      </ol>
    </li>
  )
}

function formatDate(date: Date): string {
  const formatter = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    // weekday: 'long',
    day: '2-digit'
  });
  const formattedDate = formatter
    .format(date)
    .replace(',', '')
    .split(' ')
  // .reverse();
  // .join(' ');
  return formattedDate;

};