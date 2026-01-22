import { type EventDay, type Event as EventData } from "~/data/schedule";
import SportIcon from "~/components/SportIcon";
import MedalIcon from '~/images/icons/medal.svg?react';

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

function Event({ event }: { event: EventData }) {
  return (
    <li className={styles.eventComponent}>
      <SportIcon sport={event.sport} />
      <div className={styles.eventContent}>
        <div className={styles.timeAndSport}>
          <span className={styles.time}>
            {event.startHour}:{event.startMinute}
            {/* &ndash;
          {event.endHour}:{event.endMinute} */}
          </span>
          <span className={styles.sport}> {event.sport}</span>
        </div>
        {/* <div className={styles.sport}>{event.sport}</div> */}
        <h3 className={styles.eventHeading}>
          <span className={styles.eventTitle}>{event.title}</span>
          <span className={styles.gender}>{event.gender}</span>
        </h3>
        {
          event.details && (
            <div className={styles.eventDetails}>{event.details}</div>
          )
        }
      </div>
      <div className={styles.medalInfo}>
        {event.isMedalEvent && <MedalIcon />}
      </div>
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