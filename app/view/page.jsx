"use client";

import { useEffect, useState } from "react";
import cmsService from "../../Lib/api/cmsService";

export default function Page() {
  const [data, setData] = useState(null);
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await cmsService.getWebsiteContent();
        if (mounted) setData(res);
      } catch (error) {
        if (mounted)
          setErr(
            error?.response?.data?.error ||
              error?.response?.data?.message ||
              error?.message ||
              "Unknown error"
          );
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <div>Loading...</div>;
  if (err)
    return <div style={{ color: "red" }}>Error: {err}</div>;

  return (
    <div>
      <h1>All CMS Data</h1>
      <pre
        style={{
          textAlign: "left",
          fontSize: "0.95rem",
          lineHeight: "1.4",
        }}
      >
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}
