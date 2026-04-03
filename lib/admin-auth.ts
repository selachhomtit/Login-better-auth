export async function getAdminProfile(token: string) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API}/auth/profile`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
        },
        // Next.js caching options:
        next: { revalidate: 3600 } // Cache for 1 hour
    });

    if (!res.ok) {
        throw new Error("Failed to fetch admin data");
    }
    const data = await res.json()

    return data;
}

export async function getAdminData(token: string){
    const res = await fetch(`${process.env.NEXT_PUBLIC_API}/auth/profile`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    })
    const data = await res.json()
    return data;
}