const BASE = "http://localhost:3000/api/folders/"

const getToken = () => localStorage.getItem("token");

export const fetchFolders = async (URL) => {
    const response = await fetch(BASE + URL, {
        headers: {
            "Authorization": `Bearer ${getToken()}`,
        },
    });
    const data = await response.json();
    return data
};

export const addFolder = async (body) => {
    const response = await fetch(BASE, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${getToken()}`,
        },
        body: JSON.stringify(body),
    });

    const data = await response.json();
    return data;
}

export const updateFolder = async (folderId, body) => {
    const response = await fetch(BASE + folderId, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${getToken()}`,
        },
        body: JSON.stringify(body),
    });

    const data = await response.json();
    return data;
};

export const deleteFolder = async (folderId) => {
    const response = await fetch(BASE + folderId, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${getToken()}`,
        },
    });

    const data = await response.json();
    return data;
};