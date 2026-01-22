import { type EventDay } from "~/data/schedule";
import Event from "~/components/Event";

import styles from './EventDay.module.css'

export default function EventDay({ eventDay, isSingleSport }: { eventDay: EventDay, isSingleSport: boolean }) {
  const day = new Date(eventDay.dayTimestamp);
  const [dayNumber, weekday] = formatDate(day);
  const componentClassName = isSingleSport
    ? `${styles.Component} ${styles.singleEventComponent}`
    : styles.Component

  return (
    <li className={componentClassName}>
      {!isSingleSport && (
        <h2 className={styles.dayHeading}>
          <span className={styles.weekday}>{weekday}</span>
          <span className={styles.dayNumber}>{dayNumber}</span>
        </h2>
      )}
      <ol className={styles.eventsList}>
        {eventDay.events.map((event, idx) => <Event key={idx} {...{ event, isSingleSport }} />
        )}
      </ol>
    </li>
  )
}

function formatDate(date: Date): string[] {
  const formatter = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    day: '2-digit'
  });
  const formattedDate = formatter
    .format(date)
    .replace(',', '')
    .split(' ')
  return formattedDate;
};