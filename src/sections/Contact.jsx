import { useState } from "react";
import data from "../data/content";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function send(e) {
    e.preventDefault(); // the browser has already checked required fields and email format
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    if (!data.web3formsKey) return setStatus("error");
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: data.web3formsKey, ...values }),
      });
      if (!(await res.json()).success) throw new Error();
      form.reset();
      setStatus("sent");
    } catch { setStatus("error"); } // typed text stays in the form
  }

  return (
    <section id="contact" className="bg-slate"><div className="wrap grid gap-12 md:grid-cols-2">
      <div>
        <h2 className="h2">Have a question or an idea?</h2>
        <ul className="space-y-3 text-lg underline">
          <li><a href={`mailto:${data.email}`}>{data.email}</a></li>
          <li><a href={data.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={data.github} target="_blank" rel="noreferrer">GitHub</a></li>
        </ul>
        {data.resume && <a className="btn mt-6" href={data.resume} download>Download resume</a>}
      </div>
      <form onSubmit={send} className="space-y-4">
        {["name", "email", "subject"].map((f) => <label key={f} className="block capitalize">{f}
          <input className="field" name={f} type={f === "email" ? "email" : "text"} required /></label>)}
        <label className="block">Message<textarea className="field" name="message" rows="5" required /></label>
        {/* Hidden spam trap */}
        <input type="checkbox" name="botcheck" className="hidden" tabIndex="-1" aria-hidden="true" />
        <button className="btn" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
        <p role="status" className={status === "error" ? "text-rose" : "text-jade"}>
          {status === "sent" && "Message sent. Thank you!"}
          {status === "error" && <>Your message wasn’t sent. Please email <a className="underline" href={`mailto:${data.email}`}>{data.email}</a>.</>}
        </p>
      </form>
    </div></section>
  );
}
