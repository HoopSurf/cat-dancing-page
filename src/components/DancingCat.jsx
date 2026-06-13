import { useEffect, useRef } from 'react';
import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';
import './DancingCat.css';

const NOTES = ['🎵', '🎶', '🎸', '🎹', '🎺', '🎻'];

export default function DancingCat({ isPlaying, currentMove, onCatClick }) {
  const notesRef = useRef([]);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      const container = containerRef.current;
      if (!container) return;

      const note = document.createElement('span');
      note.className = 'music-note';
      note.textContent = NOTES[Math.floor(Math.random() * NOTES.length)];
      note.style.left = `${30 + Math.random() * 40}%`;
      note.style.top = '20%';
      container.appendChild(note);

      setTimeout(() => note.remove(), 1200);
    }, 400);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const catClass = isPlaying ? `cat-${currentMove.id}` : 'cat-idle';

  return (
    <div className="dancing-cat-container" ref={containerRef}>
      <div className="stage-glow" />
      <div
        className={`cat-wrapper ${catClass}`}
        onClick={onCatClick}
        role="button"
        tabIndex={0}
        aria-label={isPlaying ? '고양이 클릭하여 정지' : '고양이 클릭하여 댄스 시작'}
        onKeyDown={e => e.key === 'Enter' && onCatClick()}
      >
        <img src={catSvg} alt="춤추는 고양이" className="cat-image" draggable={false} />
        {!isPlaying && (
          <div className="cat-overlay">
            <span className="play-hint">클릭!</span>
          </div>
        )}
      </div>
      {isPlaying && (
        <div className="disco-overlay" aria-hidden="true" />
      )}
    </div>
  );
}
