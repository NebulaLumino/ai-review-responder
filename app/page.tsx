"use client";
import { useState } from "react";
const TONES = ["Professional & Warm","Apologetic & Compensatory","Grateful & Engaging","Humorous & Light","Formal & Sincere"];
export default function ReviewResponderPage() {
  const [review, setReview] = useState("");
  const [tone, setTone] = useState("Professional & Warm");
  const [responseType, setResponseType] = useState("Respond only");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleGenerate = async () => {
    if (!review.trim()) { setError("Please paste a customer review."); return; }
    setLoading(true); setError(""); setOutput("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ review, tone, responseType }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOutput(data.output);
    } catch (err: any) { setError(err.message); } finally { setLoading(false); }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3" style={{ color: "hsl(45, 70%, 55%)" }}>AI Restaurant Review Responder</h1>
          <p className="text-gray-400 text-lg">Generate professional, warm responses to customer reviews and get feedback theme analysis</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Customer Review *</label>
              <textarea value={review} onChange={(e) => setReview(e.target.value)} placeholder="Paste the customer review here..." rows={5} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-500 resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Response Tone</label>
              <select value={tone} onChange={(e) => setTone(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-500">
                {TONES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Include Analysis</label>
              <select value={responseType} onChange={(e) => setResponseType(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-500">
                <option value="respond only">Response Only</option>
                <option value="respond and analyze">Response + Feedback Analysis</option>
              </select>
            </div>
            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-50" style={{ backgroundColor: "hsl(45, 70%, 55%)" }}>{loading ? "Generating..." : "Generate Response"}</button>
            {error && <p className="text-red-400 text-sm">{error}</p>}
          </div>
          <div className="lg:col-span-2">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 min-h-[500px]">
              <h2 className="text-lg font-semibold text-gray-300 mb-4">Response & Analysis</h2>
              {output ? <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: output.replace(/\n/g, "<br>") }} /> : <p className="text-gray-600 italic">Your response will appear here...</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
