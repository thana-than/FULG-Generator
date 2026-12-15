import React from 'react';

export default function UpdateButton() {
    const [readyVersion, setReadyVersion] = React.useState(null);

    React.useEffect(() => {
        if (!window.appUpdates)
            return;

        window.appUpdates.getReadyVersion().then(setReadyVersion);
        return window.appUpdates.onReady(setReadyVersion);
    }, []);

    if (!readyVersion)
        return null;

    return <button onClick={window.appUpdates.install}>UPDATE TO {readyVersion}</button>;
}
