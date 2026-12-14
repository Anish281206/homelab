"use client";

import { useEffect, useRef, useState } from "react";

let bookingHandlerRegistered = false;

function createCalBootstrap(onLoadError) {
  const queue = (target, args) => target.q.push(args);
  const cal = (...args) => {
    if (!cal.loaded) {
      cal.ns = {};
      cal.q = [];
      const script = document.createElement("script");
      script.src = "https://app.cal.com/embed/embed.js";
      script.async = true;
      script.onerror = () => onLoadError("Cal.com could not load its booking calendar.");
      document.head.appendChild(script);
      cal.loaded = true;
    }

    if (args[0] === "init") {
      const namespace = args[1];
      const api = (...apiArgs) => queue(api, apiArgs);
      api.q = [];
      if (typeof namespace === "string") {
        cal.ns[namespace] = cal.ns[namespace] || api;
        queue(cal.ns[namespace], args);
        queue(cal, ["initNamespace", namespace]);
      } else {
        queue(cal, args);
      }
      return;
    }

    queue(cal, args);
  };

  return cal;
}

export default function CalBookingEmbed({ calLink }) {
  const [error, setError] = useState("");
  const initialized = useRef(false);

  useEffect(() => {
    if (!calLink || initialized.current) return undefined;
    initialized.current = true;

    const namespace = "homeLabBooking";
    const callback = () => window.location.assign("/login?next=%2Fdashboard");
    const cal = window.Cal || createCalBootstrap((message) => setError(message));
    window.Cal = cal;
    try {
      cal("init", namespace, { origin: "https://app.cal.com" });
      cal.ns[namespace]("inline", {
        elementOrSelector: "#cal-booking",
        calLink,
        config: { layout: "month_view" }
      });
      cal.ns[namespace]("ui", {
        theme: "light",
        cssVarsPerTheme: {
          light: {
            "cal-brand": "#007ba7",
            "cal-bg": "#ffffff",
            "cal-bg-emphasis": "#f7fafc",
            "cal-text": "#17232e"
          }
        }
      });
      if (!bookingHandlerRegistered) {
        cal("on", { action: "bookingSuccessfulV2", callback });
        cal("on", {
          action: "linkFailed",
          callback: (event) => setError(event.detail?.data?.msg || "Cal.com could not load this booking link.")
        });
        bookingHandlerRegistered = true;
      }
    } catch (embedError) {
      setError(
        embedError instanceof Error
          ? embedError.message
          : "Cal.com could not load this booking calendar."
      );
    }

    return undefined;
  }, [calLink]);

  if (!calLink) {
    return (
      <div className="booking-unavailable" role="status">
        <h2>Booking is not configured</h2>
        <p>Add <code>NEXT_PUBLIC_CAL_LINK</code> with your Cal.com username and event slug to accept bookings.</p>
      </div>
    );
  }

  return (
    <div className="cal-booking-wrap">
      {error && (
        <p className="auth-message is-error" role="alert">
          {error} <a href={`https://cal.com/${calLink}`} target="_blank" rel="noopener noreferrer">Open Cal.com</a>
        </p>
      )}
      <div id="cal-booking" className="cal-booking" aria-label="Choose a time for your Home-LAB session" />
    </div>
  );
}
