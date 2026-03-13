import { useState, useEffect } from "react";
import API from "./api";

export default function JournalPage() {

    const userId = "123";

    const [text, setText] = useState("");
    const [ambience, setAmbience] = useState("forest");
    const [entries, setEntries] = useState([]);
    const [insights, setInsights] = useState(null);

    const fetchEntries = async () => {
        const res = await API.get(`/journal/${userId}`);
        setEntries(res.data);
    };

    const createEntry = async () => {
        await API.post("/journal", {
            userId,
            ambience,
            text
        });

        setText("");
        fetchEntries();
    };

    const analyzeEntry = async (entry) => {

        const res = await API.post("/journal/analyze", {
            id: entry.id,
            text: entry.text
        });

        alert("Emotion: " + res.data.analysis.emotion);

        fetchEntries();
    };

    const fetchInsights = async () => {
        const res = await API.get(`/journal/insights/${userId}`);
        setInsights(res.data);
    };

    useEffect(() => {
        fetchEntries();
    }, []);

    return (

        <div className="flex flex-col items-center justify-center p-10">

            <h1 className="text-4xl font-bold text-center text-red-900 mb-6">
                🌿 AI Journal
            </h1>

            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write your journal..."
                className="w-full max-w-lg border border-gray-400 p-3 rounded resize-none focus:outline-none focus:ring-2 focus:ring-green-400"
            />

            <select
                value={ambience}
                onChange={(e) => setAmbience(e.target.value)}
                className="mt-3 mb-3 border p-2 rounded"
            >
                <option value="forest">Forest</option>
                <option value="ocean">Ocean</option>
                <option value="mountain">Mountain</option>
            </select>

            <button
                onClick={createEntry}
                disabled={!text.trim()}
                className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
            >
                Save Entry
            </button>

            <hr className="my-5 w-full max-w-lg" />

            <h3 className="text-xl font-semibold mb-3">Entries</h3>

            {entries.map(entry => (

                <div key={entry.id} className="border p-4 rounded-lg shadow-sm mb-4 w-full max-w-lg">

                    <p className="capitalize">{entry.text}</p>

                    <p className="text-sm text-gray-600 mt-1">
                        Emotion: {entry.emotion || "Not analyzed"}
                    </p>

                    <button
                        onClick={() => analyzeEntry(entry)}
                        className="mt-2 bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                    >
                        Analyze
                    </button>

                </div>

            ))}

            <hr className="my-5 w-full max-w-lg" />

            <button
                onClick={fetchInsights}
                className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
            >
                Get Insights
            </button>

            {insights && (

                <div className="mt-4 border p-4 rounded w-full max-w-lg">

                    <p>Total Entries: {insights.totalEntries}</p>
                    <p>Top Emotion: {insights.topEmotion}</p>
                    <p>Most Used Ambience: {insights.mostUsedAmbience}</p>
                    <p>Keywords: {insights.recentKeywords.join(", ")}</p>

                </div>

            )}

        </div>
    );

}