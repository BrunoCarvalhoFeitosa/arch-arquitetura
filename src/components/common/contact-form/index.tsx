"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import { contactSchema } from "@/schemas/contact-form.schema";
import type { ContactResponse } from "@/types/contact-form.types";
import { formatPhone } from "@/utils/format-phone";
import UserIcon from "@/components/ui/icons/user";
import MailIcon from "@/components/ui/icons/mail";
import PhoneIcon from "@/components/ui/icons/phone";
import MessageIcon from "@/components/ui/icons/message";

interface ContactFormProps {
  origin: {
    x: number;
    y: number;
  };
  onClose: () => void;
}

type ContactField = "name" | "email" | "phone" | "message";
type ContactErrors = Partial<Record<ContactField, string>>;

const ContactForm = ({ origin, onClose }: ContactFormProps) => {
  const [mounted, setMounted] = useState<boolean>(false);
  const [greeting, setGreeting] = useState<string>("Bom dia.");
  const [isSending, setIsSending] = useState<boolean>(false);
  const [phone, setPhone] = useState<string>("");
  const [feedback, setFeedback] = useState<string>("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [brasiliaTime, setBrasiliaTime] = useState<string>("--:--:--");
  const containerRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);

  const resetForm = () => {
    setFeedback("");
    setErrors({});
    setPhone("");
    setIsSending(false);

    const form = containerRef.current?.querySelector("form");
    form?.reset();
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const updateBrasiliaTime = () => {
      const now = new Date();

      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "America/Sao_Paulo",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }).formatToParts(now);

      const hour = Number(
        parts.find((part) => part.type === "hour")?.value
      );

      const minute = Number(
        parts.find((part) => part.type === "minute")?.value
      );

      const totalMinutes = hour * 60 + minute;

      if (totalMinutes >= 360 && totalMinutes < 720) {
        setGreeting("Bom dia.");
      } else if (totalMinutes >= 720 && totalMinutes < 1140) {
        setGreeting("Boa tarde.");
      } else {
        setGreeting("Boa noite.");
      }

      setBrasiliaTime(
        new Intl.DateTimeFormat("pt-BR", {
          timeZone: "America/Sao_Paulo",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hourCycle: "h23",
        }).format(now)
      );
    };

    updateBrasiliaTime();

    const interval = window.setInterval(updateBrasiliaTime, 1000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const container = containerRef.current;

    if (container) {
      gsap.fromTo(
        container,
        {
          clipPath: `circle(0px at ${origin.x}px ${origin.y}px)`,
        },
        {
          clipPath: `circle(150vmax at ${origin.x}px ${origin.y}px)`,
          duration: 2,
          ease: "power4.inOut",
        }
      );
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mounted, origin]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  const handleClose = () => {
    const container = containerRef.current;

    if (!container || closingRef.current) return;

    closingRef.current = true;

    gsap.to(container, {
      clipPath: `circle(0px at ${origin.x}px ${origin.y}px)`,
      duration: 2,
      ease: "power3.inOut",
      onComplete: () => {
        resetForm();
        gsap.set(container, { visibility: "hidden" });
        closingRef.current = false;
        onClose();
      },
    });
  };

  const clearFieldError = (field: ContactField) => {
    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSending) return;

    setFeedback("");
    setErrors({});

    const form = event.currentTarget;
    const formData = new FormData(form);

    const validation = contactSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      message: formData.get("message"),
    });

    if (!validation.success) {
      const fieldErrors: ContactErrors = {};

      validation.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if (
          ["name", "email", "phone", "message"].includes(
            String(field)
          ) &&
          !fieldErrors[field as ContactField]
        ) {
          fieldErrors[field as ContactField] = issue.message;
        }
      });

      setErrors(fieldErrors);
      return;
    }

    setIsSending(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(validation.data),
      });

      const result: ContactResponse = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Erro ao enviar mensagem."
        );
      }

      setFeedback("Mensagem enviada com sucesso");

      form.reset();
      setPhone("");
      setErrors({});
    } catch (error) {
      setFeedback(
        error instanceof Error
          ? error.message
          : "Não foi possível enviar sua mensagem."
      );
    } finally {
      setIsSending(false);
    }
  };

  if (!mounted) return null;

  return createPortal(
    <div
      ref={containerRef}
      className="fixed inset-0 overflow-hidden z-9999"
      style={{ clipPath: `circle(0px at ${origin.x}px ${origin.y}px)` }}
    >
      <div
        className="absolute inset-0 bg-black/90 cursor-pointer"
        onClick={handleClose}
      />
      <div className="absolute inset-0 flex w-full h-full flex-col overflow-y-auto bg-[#141414] px-6 py-10 md:p-6">
        <div className="mx-auto flex w-full flex-1 flex-col">
          <div className="mb-12 flex justify-between border-b border-zinc-800">
            <div className="flex flex-col gap-2 items-start">
              <div className="flex items-center gap-x-1">
                <h2 className="py-0.5 px-2 font-suisse text-sm md:text-sm lg:text-base font-medium tracking-tighter text-white bg-zinc-700">
                  Entre em contato conosco
                </h2>
              </div>
              <div className="-translate-x-1">
                <span className="font-suisse text-6xl md:text-8xl tracking-tighter text-white">
                  {greeting}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClose}
              data-cursor-text="Clique para fechar o formulário de contato"
              aria-label="Fechar formulário"
              className="flex size-12 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-white transition-all duration-500 hover:bg-[#665C48]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
          <div className="flex flex-col lg:flex-row items-start">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="grid grid-cols-1 gap-x-12 gap-y-8 xl:grid-cols-3 w-full lg:w-fit lg:flex-1"
            >
              <div className="flex flex-col gap-3">
                <label
                  htmlFor="contact-name"
                  className="text-sm tracking-tighter text-zinc-400"
                >
                  Nome
                </label>
                <div className="relative flex items-center">
                  <span className="absolute top-1/2 -translate-y-1/2 left-0">
                    <UserIcon
                      width="14"
                      height="14"
                      className={cn(
                        "transition-colors duration-200",
                        errors.name ? "text-red-400" : "text-zinc-600 group-focus-within:text-white"
                      )}
                    />
                  </span>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Seu nome"
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    onChange={() => clearFieldError("name")}
                    className={cn(
                      "pl-5 text-sm w-full border-b bg-transparent py-3 text-white outline-none transition-colors placeholder:text-zinc-600",
                      errors.name ? "border-red-400 placeholder:text-red-400" : "border-zinc-800 focus:border-white"
                    )}
                  />
                </div>
                {errors.name && (
                  <span
                    id="contact-name-error"
                    role="alert"
                    className="text-[10px] text-red-400"
                  >
                    {errors.name}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-3">
                <label
                  htmlFor="contact-email"
                  className="text-sm tracking-tighter text-zinc-400"
                >
                  E-mail
                </label>
                <div className="relative flex items-center">
                  <span className="absolute top-1/2 -translate-y-1/2 left-0">
                    <MailIcon
                      width="14"
                      height="14"
                      className={cn(
                        "transition-colors duration-200",
                        errors.email ? "text-red-400" : "text-zinc-600 group-focus-within:text-white"
                      )}
                    />
                  </span>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="Seu e-mail"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    onChange={() => clearFieldError("email")}
                    className={cn(
                      "pl-5 w-full text-sm border-b bg-transparent py-3 text-white outline-none transition-colors placeholder:text-zinc-600",
                      errors.email ? "border-red-400 placeholder:text-red-400" : "border-zinc-800 focus:border-white"
                    )}
                  />
                </div>
                {errors.email && (
                  <span
                    id="contact-email-error"
                    role="alert"
                    className="text-[10px] text-red-400"
                  >
                    {errors.email}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-3">
                <label
                  htmlFor="contact-phone"
                  className="text-sm tracking-tighter text-zinc-400"
                >
                  Telefone
                </label>
                <div className="relative flex items-center">
                  <span className="absolute top-1/2 -translate-y-1/2 left-0">
                    <PhoneIcon
                      width="14"
                      height="14"
                      className={cn(
                        "transition-colors duration-200",
                        errors.phone ? "text-red-400" : "text-zinc-600 group-focus-within:text-white"
                      )}
                    />
                  </span>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="Seu telefone"
                    autoComplete="tel"
                    value={phone}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                    onChange={(event) => {
                      setPhone(formatPhone(event.target.value));
                      clearFieldError("phone");
                    }}
                    className={cn(
                      "pl-5 text-sm w-full border-b bg-transparent py-3 text-white outline-none transition-colors placeholder:text-zinc-600",
                      errors.phone ? "border-red-400 placeholder:text-red-400" : "border-zinc-800 focus:border-white"
                    )}
                  />
                </div>
                {errors.phone && (
                  <span
                    id="contact-phone-error"
                    role="alert"
                    className="text-[10px] text-red-400"
                  >
                    {errors.phone}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-3 xl:col-span-3">
                <label
                  htmlFor="contact-message"
                  className="text-sm tracking-tighter text-zinc-400"
                >
                  Mensagem
                </label>
                <div className="relative flex items-center">
                  <span className="absolute top-1/2 -translate-y-1/2 left-0">
                    <MessageIcon
                      width="14"
                      height="14"
                      className={cn(
                        "transition-colors duration-200",
                        errors.message ? "text-red-400" : "text-zinc-600 group-focus-within:text-white"
                      )}
                    />
                  </span>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={1}
                    placeholder="Conte um pouco sobre o seu projeto..."
                    aria-invalid={!!errors.message}
                    aria-describedby={ errors.message ? "contact-message-error" : undefined}
                    onChange={() => clearFieldError("message")}
                    className={cn(
                      "pl-5 w-full text-sm resize-none border-b bg-transparent py-3 text-white outline-none transition-colors placeholder:text-zinc-600",
                      errors.message ? "border-red-400 placeholder:text-red-400" : "border-zinc-800 focus:border-white"
                    )}
                  />
                </div>
                {errors.message && (
                  <span
                    id="contact-message-error"
                    role="alert"
                    className="text-[10px] text-red-400"
                  >
                    {errors.message}
                  </span>
                )}
              </div>
              <div className="xl:col-span-2 flex flex-col items-start">
                <button
                  type="submit"
                  disabled={isSending}
                  aria-live="polite"
                  className={cn(
                    "group pl-8 py-2 pr-2 flex items-center gap-5 rounded-full text-sm font-medium transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed",
                    feedback
                      ? feedback.includes("sucesso")
                        ? "bg-[#665C48] text-white"
                        : "bg-red-500 text-white"
                      : "bg-white text-black hover:bg-[#665C48] hover:text-white"
                  )}
                >
                  <span>
                    {isSending
                      ? "Enviando..."
                      : feedback || "Enviar mensagem"}
                  </span>
                  <span
                    className={cn(
                      "p-3 h-full rounded-full bg-black transition-transform duration-300",
                      !feedback && "group-hover:rotate-45"
                    )}
                  >
                    {feedback?.includes("sucesso") ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-emerald-400"
                      >
                        <path d="m5 12 4 4L19 6" />
                      </svg>
                    ) : feedback ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-red-400"
                      >
                        <path d="M18 6 6 18" />
                        <path d="m6 6 12 12" />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-white"
                        aria-hidden="true"
                      >
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    )}
                  </span>
                </button>
              </div>
            </form>
            <div className="mt-16 lg:mt-0 xl:px-10 w-full lg:w-100 xl:w-110 h-full flex flex-col lg:items-end gap-8">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-1">
                  <span className="relative p-0.5 size-4 rounded-full bg-[#665C48]/20">
                    <span className="absolute inset-0 top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 size-1 rounded-full bg-[#665C48] animate-ping z-1" />
                  </span>
                  <span className="text-xs tracking-tighter text-[#665C48]">
                    Horário local — Brasília
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-suisse text-5xl md:text-6xl font-bold tracking-tighter tabular-nums text-[#665C48]">
                    {brasiliaTime}
                  </span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-sm tracking-tighter text-white">
                  E-mail
                </span>
                <span className="font-suisse text-3xl text-white">
                  hello@arc.com
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-sm tracking-tighter text-white">
                  Studio
                </span>
                <span className="text-xs text-white">
                  Avenida Paulista, 5433 - São Paulo
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ContactForm;
