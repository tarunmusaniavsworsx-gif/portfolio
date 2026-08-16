"use client";

const fieldClass =
  "w-full border-b border-border bg-transparent py-3 text-base outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground";

export function ContactForm({ projectTypePlaceholder }: { projectTypePlaceholder: string }) {
  return (
    <form className="grid gap-10" onSubmit={(e) => e.preventDefault()}>
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="eyebrow">
            Name
          </label>
          <input id="name" name="name" className={fieldClass} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="email" className="eyebrow">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={fieldClass}
            placeholder="you@email.com"
          />
        </div>
      </div>
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <label htmlFor="type" className="eyebrow">
            Project type
          </label>
          <input
            id="type"
            name="type"
            className={fieldClass}
            placeholder={projectTypePlaceholder}
          />
        </div>
        <div>
          <label htmlFor="company" className="eyebrow">
            Company
          </label>
          <input
            id="company"
            name="company"
            className={fieldClass}
            placeholder="Your organization"
          />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="eyebrow">
          About the project
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={`${fieldClass} resize-none`}
          placeholder="Scope, timeline and anything else worth knowing."
        />
      </div>
      <button
        type="submit"
        className="justify-self-start border-b border-foreground pb-1 text-[0.8rem] uppercase tracking-[0.2em] transition-opacity hover:opacity-60"
      >
        Send enquiry
      </button>
    </form>
  );
}
