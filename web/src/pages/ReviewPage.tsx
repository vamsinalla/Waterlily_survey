import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getResponse } from "../api";

export default function ReviewPage() {
  const { surveyId, responseId } = useParams();
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    if (!surveyId || !responseId) return;
    getResponse(Number(surveyId), Number(responseId)).then((d) => setData(d));
  }, [surveyId, responseId]);

  if (!data) return <div className="p-8">Loading response...</div>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-xl font-bold mb-4">Thank you — review</h2>
      <div className="mb-4">
        <strong>Survey:</strong> {data.survey.title}
      </div>
      <div className="space-y-3">
        {data.survey.questions.map((q: any) => (
          <div key={q.id} className="p-3 border rounded">
            <div className="font-semibold">{q.title}</div>
            <div className="text-gray-700">{String(data.data[q.id] ?? "")}</div>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <Link to="/" className="text-blue-600">Back to survey</Link>
      </div>
    </div>
  );
}
