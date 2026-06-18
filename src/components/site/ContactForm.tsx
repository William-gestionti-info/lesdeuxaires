import { useState } from "react";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2, "Veuillez entrer votre nom").max(100),
  email: z.string().trim().email("Courriel invalide").max(255),
  phone: z.string().trim().min(7, "Téléphone invalide").max(30),
  interest: z.string().max(80).optional(),
  message: z.string().trim().min(5, "Veuillez préciser votre message").max(1500),
});

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        errs[issue.path[0] as string] = issue.message;
      }
      setErrors(errs);
      setStatus("error");
      return;
    }
    setErrors({});
    setStatus("ok");
    e.currentTarget.reset();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div className="grid md:grid-cols-2 gap-6">
        <Field name="name" label="Nom complet" placeholder="Jean Dupont" error={errors.name} />
        <Field name="phone" type="tel" label="Téléphone" placeholder="(514) 000-0000" error={errors.phone} />
      </div>
      <Field name="email" type="email" label="Courriel" placeholder="jean@exemple.com" error={errors.email} />
      <div className="space-y-2">
        <label className="text-[10px] uppercase tracking-widest font-bold">Type de service</label>
        <select
          name="interest"
          className="w-full bg-accent/30 border-0 focus:ring-2 focus:ring-primary/30 rounded-lg px-4 py-3 outline-none text-foreground"
          defaultValue="autonome"
        >
          <option value="autonome">Personne autonome</option>
          <option value="semi-autonome">Personne semi-autonome</option>
          <option value="repit">Répit / Court séjour</option>
          <option value="visite">Visite des lieux</option>
        </select>
      </div>
      <div className="space-y-2">
        <label className="text-[10px] uppercase tracking-widest font-bold">Votre message</label>
        <textarea
          name="message"
          rows={5}
          placeholder="Comment pouvons-nous vous aider ?"
          className="w-full bg-accent/30 border-0 focus:ring-2 focus:ring-primary/30 rounded-lg px-4 py-3 outline-none resize-none"
        />
        {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
      </div>
      <button
        type="submit"
        className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-bold uppercase tracking-widest hover:brightness-110 transition-all"
      >
        Envoyer la demande
      </button>
      {status === "ok" && (
        <p className="text-sm text-primary font-medium">
          Merci ! Nous vous contacterons sous 24 heures.
        </p>
      )}
      {status === "error" && Object.keys(errors).length === 0 && (
        <p className="text-sm text-destructive">Une erreur est survenue. Veuillez réessayer.</p>
      )}
    </form>
  );
}

function Field({
  name, label, type = "text", placeholder, error,
}: { name: string; label: string; type?: string; placeholder?: string; error?: string }) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] uppercase tracking-widest font-bold">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full bg-accent/30 border-0 focus:ring-2 focus:ring-primary/30 rounded-lg px-4 py-3 outline-none"
      />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}