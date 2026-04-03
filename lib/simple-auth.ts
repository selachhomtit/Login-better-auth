interface LoginData {
    email: string;
    password: string;
}
interface LoginResponse {
    message: string;
    user: unknown;
    token: string;
    refreshToken?: string;
}

export const loginAdmin = async (
    loginData: LoginData,
): Promise<LoginResponse> => {
    try {
        const response = await fetch("/api/login", { // Hits your Next.js route
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(loginData),
        });

        const data = await response.json();

        if (!response.ok) throw new Error(data.message);

        // No more secureLocalStorage.setItem("authToken", ...)!
        // The cookie is already handled by the browser.

        return data;

    } catch (error) {
        throw error;
    }
};