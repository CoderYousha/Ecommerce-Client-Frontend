import { useState } from "react";

export function useLocation() {
    const [city, setCity] = useState('');
    const [street, setStreet] = useState('');
    const [building, setBuilding] = useState('');
    const [floor, setFloor] = useState('');

    return {
        city, setCity, street, setStreet, building, setBuilding, floor, setFloor,
    };
}