import AlpineSkiingIcon from '~/images/icons/alpine-skiing.svg?react';
import BiathlonIcon from '~/images/icons/biathlon.svg?react';
import BobsleighIcon from '~/images/icons/bobsleigh.svg?react';
import CrossCountrySkiingIcon from '~/images/icons/cross-country-skiing.svg?react';
import CurlingIcon from '~/images/icons/curling.svg?react';
import FigureSkatingIcon from '~/images/icons/figure-skating.svg?react';
import FreestyleSkiingIcon from '~/images/icons/freestyle-skiing.svg?react';
import IceHockeyIcon from '~/images/icons/ice-hockey.svg?react';
import LugeIcon from '~/images/icons/luge.svg?react';
import MedalIcon from '~/images/icons/medal.svg?react';
import NordicCombinedIcon from '~/images/icons/nordic-combined.svg?react';
import ShortTrackSpeedSkatingIcon from '~/images/icons/short-track-speed-skating.svg?react';
import SkeletonIcon from '~/images/icons/skeleton.svg?react';
import SkiJumpingIcon from '~/images/icons/ski-jumping.svg?react';
import SkiMountaineeringIcon from '~/images/icons/ski-mountaineering.svg?react';
import SnowboardIcon from '~/images/icons/snowboard.svg?react';
import SpeedSkatingIcon from '~/images/icons/speed-skating.svg?react';

import styles from './SportIcon.module.css'

type IconComponent = React.FC<React.SVGProps<SVGSVGElement>>;

export default function SportIcon({ sport }: { sport: string }) {
  const Icon = getIconBySport(sport);
  if (!Icon) {
    return null;
  }

  return (
    <div className={styles.component}>
      <Icon />
    </div>
  )
}

function getIconBySport(sport: string) {
  const iconsBySport: Record<string, IconComponent> = {
    "Curling": CurlingIcon,
    "Ice hockey": IceHockeyIcon,
    "Snowboard": SnowboardIcon,
    "Figure skating": FigureSkatingIcon,
    "Opening Ceremony": MedalIcon,
    "Freestyle skiing": FreestyleSkiingIcon,
    "Alpine skiing": AlpineSkiingIcon,
    "Cross-country skiing": CrossCountrySkiingIcon,
    "Speed skating": SpeedSkatingIcon,
    "Luge": LugeIcon,
    "Ski jumping": SkiJumpingIcon,
    "Biathlon": BiathlonIcon,
    "Short track speed skating": ShortTrackSpeedSkatingIcon,
    "Nordic combined": NordicCombinedIcon,
    "Skeleton": SkeletonIcon,
    "Bobsleigh": BobsleighIcon,
    "Ski mountaineering": SkiMountaineeringIcon,
    "Closing Ceremony": MedalIcon,
  };

  return iconsBySport[sport];
}