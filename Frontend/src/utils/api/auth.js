const BASE = "http://localhost:3000/api/auth/"

export const loginUser = async (body) => {
    const response = await fetch(BASE + "login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
    });

    const data = await response.json();
    return data;
};

export const signupUser = async (body) => {
    const response = await fetch(BASE + "signup", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
    });

    const data = await response.json();
    return data;
};

export const getMe = async (token) => {
    const response = await fetch(BASE + "me", {
        headers: {
            "Authorization": `Bearer ${token}`,
        },
    });

    const data = await response.json();
    return data;
};
