import LocalStorage from "@bonny-kato/localstorage";
import { useState } from "react";

export const lStorage = new LocalStorage("NOTIFY_AFRICA");
export const lStorageKeys = {
    KNOWLEDGE_ID: "training-knowledge-id",
    TRAINING_PROGRESS: "training-progress",
};

export const useLocalStorageState = <T>(key: string, initialValue: T) => {
    const [storedValue, setStoredValue] = useState<T>(() => {
        try {
            return lStorage.getValue(key, initialValue);
        } catch {
            return initialValue;
        }
    });
    const setValue = (value: T | ((val: T) => T)) => {
        try {
            const valueToStore =
                value instanceof Function
                    ? (value as (val: T) => T)(storedValue)
                    : value;
            setStoredValue(valueToStore);

            lStorage.setValue(key, valueToStore as string);
        } catch {
            // A more advanced implementation would handle the error case
        }
    };

    return [storedValue, setValue] as const;
};
