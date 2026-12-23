"use server";

export type ContactState = {
  status: "idle" | "sent" | "error";
  message: string;
  /** What the visitor typed, so an error doesn't wipe the form. */
  values?: { name: string; email: string; message: string };
};

// Runs on the server, so your key and your email address never reach the browser.
// It needs RESEND_API_KEY and CONTACT_EMAIL, in .env.local here and in the project settings on Vercel.
export async function sendMessage(_: ContactState, form: FormData): Promise<ContactState> {
  const read = (field: string) => String(form.get(field) ?? "").trim();
  const values = { name: read("name"), email: read("email"), message: read("message") };
  const fail = (message: string): ContactState => ({ status: "error", message, values });
  const sent: ContactState = { status: "sent", message: "Thanks! Your message is on its way." };

  // People can't see this field. Only spam bots fill it in, so let them think it worked.
  if (read("website")) return sent;

  // The browser checks these too, but anyone can skip the browser and call this directly.
  if (!values.name || values.name.length > 100) return fail("Please enter your name.");
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(values.email) || values.email.length > 254)
    return fail("Please enter a valid email address.");
  if (!values.message) return fail("Please write a message.");
  if (values.message.length > 5000) return fail("That message is too long. Please keep it under 5000 characters.");

  const { RESEND_API_KEY, CONTACT_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_EMAIL) {
    console.error("The contact form needs RESEND_API_KEY and CONTACT_EMAIL.");
    return fail("The form isn't connected yet. Please message me on LinkedIn instead.");
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        // Resend's shared address. It can only send to the address you signed up with, which is all this needs.
        from: "Portfolio <onboarding@resend.dev>",
        to: CONTACT_EMAIL,
        reply_to: values.email,
        subject: `Portfolio message from ${values.name.replace(/\s+/g, " ")}`,
        text: `${values.message}\n\n${values.name}\n${values.email}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Resend answered ${response.status}: ${await response.text()}`);
  } catch (error) {
    console.error("The contact form couldn't send a message.", error);
    return fail("Something went wrong and your message wasn't sent. Please try again.");
  }
  return sent;
}
