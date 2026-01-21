import { type EventDay, type Event as EventData } from "~/data/schedule";
import SportIcon from "~/components/SportIcon";

import styles from './EventDay.module.css'

export default function EventDay({ eventDay }: { eventDay: EventDay }) {
  return (
    <li className={styles.component}>
      <h2 className={styles.day}>Day: {eventDay.day}</h2>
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
        <div className={styles.time}>
          {event.startHour}:{event.startMinute}&ndash;
          {event.endHour}:{event.endMinute}
        </div>
        <div className={styles.sport}>{event.sport}</div>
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
        {event.isMedalEvent && <span>m</span>}
      </div>
    </li>
  )
}