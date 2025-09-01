// constants.js
import ClearIcon from "./assets/Clear.svg";
import CloudIcon from "./assets/Clouds.svg";
import CloudWindIcon from "./assets/Cloud_wind.svg";
import DrizzleIcon from "./assets/Drizzle.svg";
import RainIcon from "./assets/Rain.svg";
import SnowIcon from "./assets/Snow.svg";
import ThunderstormIcon from "./assets/Thunderstorm.svg";
import TornadoIcon from "./assets/Tornado.svg";

export const weatherCodes = {
  Clear: [1000],
  Clouds: [1003, 1006, 1009],
  Cloud_wind: [1030, 1135, 1147],
  Drizzle: [
    1063, 1150, 1153, 1168, 1171, 1180, 1183, 1198, 1201, 1240, 1243, 1246,
    1273, 1276,
  ],
  Rain: [1186, 1189, 1192, 1195, 1243, 1246],
  Snow: [
    1066, 1069, 1072, 1114, 1117, 1204, 1207, 1210, 1213, 1216, 1219, 1222,
    1225, 1237, 1249, 1252, 1255, 1258, 1261, 1264, 1279, 1282,
  ],
  Thunderstorm: [1087, 1279, 1282],
  Tornado: [1273, 1276], 
};

export const weatherIcons = {
  Clear: ClearIcon,
  Clouds: CloudIcon,
  Cloud_wind: CloudWindIcon,
  Drizzle: DrizzleIcon,
  Rain: RainIcon,
  Snow: SnowIcon,
  Thunderstorm: ThunderstormIcon,
  Tornado: TornadoIcon,
};