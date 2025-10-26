import { useEffect, useState } from "react";
import { api } from "../shared/api/client.js";

export default function AdminPage() {
  const [data, setData] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/admin");
        setData(res.data);
      } catch (e) {
        setErr(e?.response?.data?.message || "Forbidden");
      }
    })();
  }, []);

  if (err) return <div style={{ color: "red" }}>{err}</div>;
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}