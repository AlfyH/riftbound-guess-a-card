import { useDailyGame } from '../hooks/useDailyGame';
import { Header } from '../components/Header/Header';
import { DailyGame } from '../components/DailyGame/DailyGame';

export default function Home() {
  const game = useDailyGame();

  return (
    <div className="page">
      <Header
        dayNumber={game.dayNumber}
        streak={game.streak}
        gameStatus={game.gameStatus}
      />
      <DailyGame game={game} />
    </div>
  );
}
