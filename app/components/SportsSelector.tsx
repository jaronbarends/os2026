import { useSearchParams } from 'react-router';
import type { ChangeEvent } from "react";
import { getAllSports } from "~/data/schedule";
import SportIcon from "~/components/SportIcon";

import styles from './SportsSelector.module.css'

export default function SportsSelector({ isSingleSport }: { isSingleSport: boolean }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const currSport = searchParams.get('sport') || ''
  const allSports = getAllSports();

  return (
    <div className={styles.component}>
      {isSingleSport && (
        <SportIcon sport={currSport} />
      )}
      <select value={currSport} className={styles.select} onChange={handleChange}>
        <option value='default'>Default sports</option>
        <option value=''>All sports</option>
        {allSports.map((sport, idx) => (
          <option key={idx} value={sport}>{sport}</option>
        ))}
      </select>
    </div>
  )

  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    const value = event.target.value;
    setSearchParams(
      prev => {
        if (value) {
          prev.set('sport', value);
        } else {
          prev.delete('sport');
        }
        return prev;
      },
      { replace: true, viewTransition: true }
    )
  };
}
