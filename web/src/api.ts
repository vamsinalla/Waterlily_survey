import axios from "axios";
const API = axios.create({ baseURL: "http://localhost:4000/api" });

export const getSurvey = (id: number) => API.get(`/surveys/${id}`).then(r=>r.data);
export const postResponse = (id: number, data: any) => API.post(`/surveys/${id}/responses`, { data }).then(r=>r.data);
export const getResponse = (surveyId: number, responseId: number) => API.get(`/surveys/${surveyId}/responses/${responseId}`).then(r=>r.data);
