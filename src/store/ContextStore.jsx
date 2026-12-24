import React from "react";

// The context and its provider intentionally share this module.
// eslint-disable-next-line react-refresh/only-export-components
export const ContextStorage = React.createContext();

export function StoreProvider({ children }) {
    const [events, setEvents] = React.useState(
        JSON.parse(localStorage.getItem("events")) || []
    );
    React.useEffect(() => {
        localStorage.setItem("events", JSON.stringify(events));
    }, [events]);

    const addEvent = (event) => setEvents((previousEvents) => [...previousEvents, event]);

    return (
        <ContextStorage.Provider value={{ events, addEvent }}>
            {children}
        </ContextStorage.Provider>
    );
}