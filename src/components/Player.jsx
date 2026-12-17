
// menually
import { useState } from "react";

export default function Player({ initialName, symbol, isActive, onChangeName, isEditable = true }) {
    const [isEditing, setIsEditing] = useState(false);
    const [playerName, setPlayerName] = useState(initialName);
    function handleEditClick() {
        setIsEditing((editing) => !editing);

        if (isEditing) {
            onChangeName(symbol, playerName)

        }

    }

    function handleChange(event) {
        setPlayerName(event.target.value);
    }

    let editablePlayerName = <span className="player-name">{playerName}</span>;

    if (isEditing && isEditable) {
        editablePlayerName = (
            <input type="text" required value={playerName} onChange={handleChange} />);
    }

    return (

        <li className={isActive ? 'active' : undefined}>
            <span className="player">
                {editablePlayerName}
                <span className="player-symbol">{symbol}</span>
            </span>
            {isEditable && (
                <button onClick={handleEditClick}>{isEditing ? "save" : "Edit"}</button>
            )}
        </li>


    );
}