export default async function Home() {
    const apiUrl = process.env.API_URL;

    if (!apiUrl) {
        throw new Error("API_URL is not set, please set it.");
    }

    const response = await fetch(`${apiUrl}/joke`, {
        cache: "no-store",
    });

    if (!response.ok) {
        throw new Error(`ERROR! API returned ${response.status}`);
    }

    const data = await response.json();

    return (
        <main>
            <h1>SpendStop</h1>
            <pre>{data.joke}</pre>
        </main>
    );
}
