import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { getSurvey, postResponse } from "../api";
import type {  Survey,  Question } from "../types";
import { useNavigate } from "react-router-dom";

export default function SurveyPage() {
  const [survey, setSurvey] = useState<Survey | null>(null);
  const [loading, setLoading] = useState(true);
  const { register, handleSubmit, control } = useForm();
  const navigate = useNavigate();

  useEffect(() => {
    getSurvey(1).then((s) => {
      setSurvey(s);
      setLoading(false);
    });
  }, []);

  const onSubmit = async (formData: any) => {
    if (!survey) return;
    // Map to { questionId: answer }
    const data: Record<string, any> = {};
    for (const q of survey.questions) {
      const key = `q_${q.id}`;
      data[q.id] = formData[key];
    }
    const resp = await postResponse(survey.id, data);
    navigate(`/review/${survey.id}/${resp.id}`);
  };

  if (loading) return <div className="p-8">Loading...</div>;
  if (!survey) return <div className="p-8">Survey not found</div>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-2">{survey.title}</h1>
      {survey.description && <p className="mb-4 text-gray-600">{survey.description}</p>}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {survey.questions.map((q: Question) => (
          <div key={q.id} className="p-4 border rounded">
            <label className="block font-semibold">{q.title}{q.required && " *"}</label>
            {q.description && <p className="text-sm text-gray-500">{q.description}</p>}
            <div className="mt-2">
              {q.type === "text" && (
                <input {...register(`q_${q.id}`, { required: q.required })} className="border p-2 w-full rounded" />
              )}
              {q.type === "number" && (
                <input type="number" {...register(`q_${q.id}`, { valueAsNumber: true, required: q.required })} className="border p-2 w-full rounded" />
              )}
              {q.type === "select" && (
                <select {...register(`q_${q.id}`, { required: q.required })} className="border p-2 w-full rounded">
                  <option value="">-- select --</option>
                  {JSON.parse(q.options || "[]").map((opt: string, idx: number) => (
                    <option key={idx} value={opt}>{opt}</option>
                  ))}
                </select>
              )}
              {q.type === "radio" && (
                <>
                  {JSON.parse(q.options || "[]").map((opt: string, idx: number) => (
                    <label key={idx} className="inline-flex items-center mr-4">
                      <input type="radio" value={opt} {...register(`q_${q.id}`, { required: q.required })} className="mr-2" />
                      {opt}
                    </label>
                  ))}
                </>
              )}
              {q.type === "checkbox" && (
                <Controller
                  control={control}
                  name={`q_${q.id}`}
                  defaultValue={[]}
                  render={({ field }) => {
                    const options = JSON.parse(q.options || "[]");
                    const selected: string[] = field.value || [];
                    const toggle = (opt: string) => {
                      if (selected.includes(opt)) field.onChange(selected.filter(s => s !== opt));
                      else field.onChange([...selected, opt]);
                    };
                    return (
                      <div>
                        {options.map((opt: string, idx: number) => (
                          <label key={idx} className="inline-flex items-center mr-4">
                            <input
                              type="checkbox"
                              checked={selected.includes(opt)}
                              onChange={() => toggle(opt)}
                              className="mr-2"
                            />
                            {opt}
                          </label>
                        ))}
                      </div>
                    );
                  }}
                />
              )}
            </div>
          </div>
        ))}
        <div>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Submit</button>
        </div>
      </form>
    </div>
  );
}
