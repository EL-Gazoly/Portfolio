// hooks/useContactForm.ts
"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { ContactFormData } from "@/types";

const initialFormState: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

// Function to call your server-side API
async function sendContactForm(formData: ContactFormData) {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });


    if (!response.ok) {
      const errorText = await response.text();
      console.error("Error response:", errorText);

      try {
        const errorJson = JSON.parse(errorText);
        throw new Error(errorJson.error || `Server error: ${response.status}`);
      } catch {
        throw new Error(`Server error: ${response.status} - ${errorText}`);
      }
    }

    return response.json();
  } catch (error) {
    console.error("Fetch error:", error);
    throw error;
  }
}

export function useContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field: keyof ContactFormData, value: string) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setFormData(initialFormState);
  };

  const validateForm = (): boolean => {
    if (!formData.name.trim()) {
      toast.error("Please enter your name");
      return false;
    }
    if (!formData.email.trim()) {
      toast.error("Please enter your email");
      return false;
    }
    if (!formData.email.includes("@")) {
      toast.error("Please enter a valid email");
      return false;
    }
    if (!formData.message.trim()) {
      toast.error("Please enter a message");
      return false;
    }
    return true;
  };

  const submitForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting || !validateForm()) return;

    setIsSubmitting(true);
    const toastId = toast.loading("Sending message...");
    try {
      await sendContactForm(formData);
      toast.success("Message sent — thanks for reaching out!", { id: toastId });
      resetForm();
    } catch (error) {
      toast.error(
        error instanceof Error && error.message
          ? error.message
          : "Failed to send message. Please email me directly.",
        { id: toastId }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    formData,
    updateField,
    resetForm,
    submitForm,
    isSubmitting,
  };
}
