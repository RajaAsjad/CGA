"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import Button from "./Button";

export default function LumaCalendar() {
  const [failed, setFailed] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const t = window.setTimeout(() => {
      try {
        const iframe = frame.current;
        if (iframe && iframe.getAttribute("data-loaded") !== "1") {
          setFailed(true);
        }
      } catch {
        setFailed(true);
      }
    }, 8000);
    return () => window.clearTimeout(t);
  }, []);

  if (failed) {
    return (
      <div className="luma-frame">
        <div className="luma-fallback">
          <h3>View the public calendar on Luma</h3>
          <p style={{ margin: "12px 0 24px" }}>
            Registration happens there. This site does not process payment.
          </p>
          <Button href={site.lumaUrl} variant="primary">
            Open Luma calendar
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="luma-frame">
      <iframe
        ref={frame}
        title="CGA public events calendar"
        src={site.lumaUrl}
        loading="lazy"
        onLoad={(e) => e.currentTarget.setAttribute("data-loaded", "1")}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
