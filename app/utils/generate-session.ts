export const generateSessionId = async (
    sessionId?: string
): Promise<string> => {
    if (!sessionId) {
        // Generate a new unique ID if one doesn't exist in sessionStorage
        sessionId = "session_" + Math.random().toString(36).slice(2, 16);
        return sessionId;
    }
    return sessionId;
};
