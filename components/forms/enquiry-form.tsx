"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Loader2, Send, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

const enquirySchema = z.object({
  parentName: z.string().min(2, "Please enter parent name"),
  childName: z.string().min(2, "Please enter child name"),
  childAge: z.coerce.number().min(2, "Age should be at least 2").max(8, "Age should be 8 or below"),
  phone: z.string().regex(/^[+]?[-()\s\d]{8,16}$/, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email"),
  visitDate: z.string().min(1, "Please choose a visit date"),
  message: z.string().min(10, "Please add a short message")
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

interface EnquiryFormProps {
  className?: string;
}

const inputBaseClass =
  "w-full rounded-2xl border border-leaf-100 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-leaf-400 focus:ring-2 focus:ring-leaf-200";

export const EnquiryForm = ({ className }: EnquiryFormProps) => {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      parentName: "",
      childName: "",
      childAge: 3,
      phone: "",
      email: "",
      visitDate: "",
      message: ""
    }
  });

  const minDate = useMemo(() => new Date().toISOString().split("T")[0], []);

  const onSubmit = async (values: EnquiryFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 900));
    console.log("Enquiry submitted", values);
    setSubmitted(true);
    reset();

    window.setTimeout(() => {
      setSubmitted(false);
    }, 3500);
  };

  return (
    <div className={cn("section-card p-6 sm:p-8", className)}>
      <div className="mb-6 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-leaf-100 text-leaf-700">
          <Sparkles size={18} />
        </span>
        <div>
          <h3 className="font-heading text-2xl text-slate-900">Book a Visit</h3>
          <p className="text-sm text-slate-500">Our admissions team will contact you shortly.</p>
        </div>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Parent Name" error={errors.parentName?.message}>
            <input className={inputBaseClass} placeholder="Enter parent name" {...register("parentName")} />
          </Field>
          <Field label="Child Name" error={errors.childName?.message}>
            <input className={inputBaseClass} placeholder="Enter child name" {...register("childName")} />
          </Field>
          <Field label="Child Age" error={errors.childAge?.message}>
            <input
              type="number"
              min={2}
              max={8}
              className={inputBaseClass}
              placeholder="e.g. 4"
              {...register("childAge", { valueAsNumber: true })}
            />
          </Field>
          <Field label="Phone Number" error={errors.phone?.message}>
            <input className={inputBaseClass} placeholder="+91" {...register("phone")} />
          </Field>
          <Field label="Email" error={errors.email?.message}>
            <input className={inputBaseClass} placeholder="you@email.com" {...register("email")} />
          </Field>
          <Field label="Preferred Visit Date" error={errors.visitDate?.message}>
            <input type="date" min={minDate} className={inputBaseClass} {...register("visitDate")} />
          </Field>
        </div>

        <Field label="Message" error={errors.message?.message}>
          <textarea
            rows={4}
            className={cn(inputBaseClass, "resize-none")}
            placeholder="Tell us what you'd like to know"
            {...register("message")}
          />
        </Field>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <Button type="submit" size="lg" disabled={isSubmitting} className="min-w-44">
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 animate-spin" size={18} />
                Sending...
              </>
            ) : (
              <>
                <Send className="mr-2" size={16} />
                Submit Enquiry
              </>
            )}
          </Button>
          <p className="text-xs text-slate-500">Demo mode: form is validated and simulated without backend API.</p>
        </div>
      </form>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 rounded-xl border border-leaf-200 bg-leaf-50 px-4 py-3 text-sm font-semibold text-leaf-700"
        >
          Thanks! Your enquiry was submitted. Our team will reach out soon.
        </motion.div>
      ) : null}
    </div>
  );
};

interface FieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
}

const Field = ({ label, error, children }: FieldProps) => {
  return (
    <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
      <span>{label}</span>
      {children}
      {error ? <span className="text-xs font-semibold text-orange-600">{error}</span> : null}
    </label>
  );
};
