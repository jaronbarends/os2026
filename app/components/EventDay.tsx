import { type EventDay, type Event as EventData } from "~/data/schedule";
import SportIcon from "~/components/SportIcon";

import styles from './EventDay.module.css'

export default function EventDay({ eventDay }: { eventDay: EventDay }) {
  return (
    <li className={styles.component}>
      <h2>Day: {eventDay.day}</h2>
      <ol className={styles.eventsList}>
        {eventDay.events.map((event, idx) => <Event key={idx} {...{ event }} />
        )}
      </ol>
    </li>
  )
}

function Event({ event }: { event: EventData }) {
  return (
    <li>
      <div className={styles.sport}>{event.sport}</div>
      <h3 className={styles.title}>{event.title}</h3>
      <SportIcon sport={event.sport} />
    </li>
  )
}