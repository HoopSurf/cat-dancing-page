import Layout from './components/Layout';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';
import './styles/global.css';

export default function App() {
  const { isPlaying, currentMove, moves, toggle, selectMove } = useAnimation();

  return (
    <Layout>
      <DancingCat
        isPlaying={isPlaying}
        currentMove={currentMove}
        onCatClick={toggle}
      />
      <AnimationControls
        isPlaying={isPlaying}
        currentMove={currentMove}
        moves={moves}
        onToggle={toggle}
        onSelectMove={selectMove}
      />
    </Layout>
  );
}
