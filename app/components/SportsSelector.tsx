import { useSearchParams } from 'react-router';
import type { ChangeEvent } from "react";
import { getAllSports } from "~/data/schedule";

import styles from './SportsSelector.module.css'

export default function SportsSelector() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currSport = searchParams.get('sport') || ''
  const allSports = getAllSports();

  return (
    <select value={currSport} className={styles.component} onChange={handleChange}>
      <option value=''>My favorites</option>
      <option value='all'>All sports</option>
      {allSports.map((sport, idx) => (
        <option key={idx} value={sport}>{sport}</option>
      ))}
    </select>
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
