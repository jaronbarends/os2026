import { type Event as EventData } from "~/data/schedule";
import SportIcon from "~/components/SportIcon";
import MedalIcon from '~/images/icons/medal.svg?react';
import { Link } from "react-router";

import styles from './Event.module.css'

export default function Event({ event }: { event: EventData }) {
  return (
    <li className={styles.component}>
      <SportIcon sport={event.sport} />
      <div className={styles.content}>
        <div className={styles.timeAndSport}>
          <span className={styles.time}>
            {event.startHour}:{event.startMinute}
            {/* &ndash;
          {event.endHour}:{event.endMinute} */}
          </span>
          <Link to={`/sport/${event.sport}`} className={styles.sport}> {event.sport}</Link>
        </div>
        {/* <div className={styles.sport}>{event.sport}</div> */}
        <h3 className={styles.heading}>
          <span className={styles.title}>{event.title}</span>
          <span className={styles.gender}>{event.gender}</span>
        </h3>
        {
          event.details && (
            <div className={styles.details}>{event.details}</div>
          )
        }
      </div>
      <div className={styles.medalInfo}>
        {event.isMedalEvent && <MedalIcon />}
      </div>
    </li>
  )
}