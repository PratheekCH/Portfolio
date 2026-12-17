export function validate(data: Record<string, unknown>) {
  const clean = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const name = clean(data.name),
    email = clean(data.email),
    message = clean(data.message);
  if (!name || name.length > 100 || /[\r\n]/.test(name))
    return { error: "Enter your name using up to 100 characters." } as const;
  if (
    email.length > 254 ||
    !/^\S+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.split("@").length !== 2
  )
    return { error: "Enter a valid reply email address." } as const;
  if (!message || message.length > 3000)
    return { error: "Enter a message of up to 3,000 characters." } as const;
  return { name, email, message } as const;
}
