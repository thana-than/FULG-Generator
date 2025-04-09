import React from 'react';
import Render from './renderer.jsx';

export default function CardOnlyKeyboardInput() {
    React.useEffect(() => {
        const keyPressEvent = (e) => {
            if (e.keyCode === 32) { //* Space key
                window.refreshCard();
            }
        };
        window.addEventListener("keydown", keyPressEvent);

        return () => {
            window.removeEventListener("keydown", keyPressEvent);
        };
    }, []);

    return (
        <div className={'main standardBackground'} >
            <Render />
        </div>
    );
};