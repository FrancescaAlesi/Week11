export const API_URL = "https://strive-benchmark.herokuapp.com/api/jobs";

export const fetchJobs = async (params) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await fetch(`${API_URL}?${queryString}`);

    if (!response.ok) {
        throw new Error(`Errore HTTP: ${response.status}`);
    }

    const { data } = await response.json();
    return data;
}