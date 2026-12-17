export default function GameOver({ winner, onRestart, onChangeMode }) {
    return (
        <div id="game-over">
            <h2>Game Over</h2>
            {winner && <p>{winner} won!</p>}
            {!winner && <p>It&apos;s a draw</p>}
            <div className="game-over-actions">
                <button onClick={onRestart}>Rematch!</button>
                {onChangeMode && (
                    <button onClick={onChangeMode}>Change Mode</button>
                )}
            </div>
        </div>
    );
}