import './AnimationControls.css';

export default function AnimationControls({ isPlaying, currentMove, moves, onToggle, onSelectMove }) {
  return (
    <div className="controls-wrapper">
      <button
        className={`toggle-btn ${isPlaying ? 'playing' : 'paused'}`}
        onClick={onToggle}
        aria-label={isPlaying ? '댄스 정지' : '댄스 시작'}
      >
        <span className="btn-icon">{isPlaying ? '⏸' : '▶'}</span>
        <span className="btn-label">{isPlaying ? '정지' : '시작'}</span>
      </button>

      <div className="move-grid" role="group" aria-label="댄스 동작 선택">
        {moves.map(move => (
          <button
            key={move.id}
            className={`move-btn ${currentMove.id === move.id && isPlaying ? 'active' : ''}`}
            onClick={() => onSelectMove(move)}
            aria-pressed={currentMove.id === move.id && isPlaying}
          >
            <span className="move-emoji">{move.emoji}</span>
            <span className="move-label">{move.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
