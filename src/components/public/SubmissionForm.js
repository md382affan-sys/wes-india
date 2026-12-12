"use client";

import { useState } from "react";

export default function SubmissionForm({ endpoint, submitLabel, includeRole = false }) {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();

      if (response.ok) {
        if (result?.data?.stored === false) {
          setStatus("pending");
          setMessage("The submission was accepted, but the database is not configured yet. It has not been stored.");
        } else {
          setStatus("success");
          setMessage("Thank you. Your submission was received.");
          form.reset();
        }
      } else {
        setStatus("error");
        setMessage(result?.message || "Please check the form and try again.");
      }
    } catch {
      setStatus("error");
      setMessage("The submission could not be sent. Please try again.");
    }
  }

  return (
    <form className="contactForm" onSubmit={handleSubmit}>
      <label>
        Name
        <input name="name" type="text" minLength={2} maxLength={100} required autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" maxLength={200} required autoComplete="email" />
      </label>
      {includeRole && (
        <label>
          Volunteer role
          <select name="role" required defaultValue="">
            <option value="" disabled>Select a role</option>
            <option>Guest Teacher</option>
            <option>Guest Speaker</option>
            <option>Student Mentor</option>
            <option>Staff Buddy</option>
            <option>Trainer</option>
            <option>Content Developer</option>
            <option>Support with Your Skills</option>
          </select>
        </label>
      )}
      <label>
        Message
        <textarea name="message" rows={5} maxLength={5000} />
      </label>
      <button className="buttonPrimary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : submitLabel}
      </button>
      {message && (
        <p role="status" aria-live="polite" className={status === "error" ? "formError" : "placeholderNotice"}>
          {message}
        </p>
      )}
    </form>
  );
}
