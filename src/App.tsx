import {TradesTemplateShell} from './templates/shared/trades/TradesTemplateShell';
import {sceneryLandscapeConfig} from './clients/scenery-landscape-maintenance/config';

export default function App() {
  return <TradesTemplateShell config={sceneryLandscapeConfig} basePath="" />;
}
