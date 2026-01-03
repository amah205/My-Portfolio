import {
  AlertCircle,
  CheckCircle,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import React from "react";
import Button from "../components/Button";
import emailjs from "@emailjs/browser";
import { useState } from "react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "amahpossible@gmail.com",
    href: "mailto:amah@example.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "08135596188",
    href: "tel:+23481355961",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "lagos,Nigeria",
    href: "#",
  },
];

function Contacts() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({
    type: null, // 'success' or 'error'
    message: "",
  });
  const handleSubmit = async (e) => {
    setIsLoading(true);
    setSubmitStatus({ type: null, message: "" });

    e.preventDefault();

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error(
          "EmailJS configuration is missing. Please check you environment"
        );
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        publicKey
      );

      setSubmitStatus({
        type: "success",
        message: "Message sent successfully!",
      });

      setFormData({ name: "", emai: "", message: "" });
    } catch (err) {
      console.log("EmailJS error", err);
      setSubmitStatus({
        type: "err",
        message: err.text || "Failed to send message",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-15 mb-10 relative overflow-hidden">
      <div className="absolute top-0 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--color-primary)] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[var(--color-highlight)] rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto px-6 relative z-10">
        {/* section header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-[var(--color-primary)] text-sm font-medium tracking-wider uppercase animate-fade-in">
            GET IN TOUCH
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-primary)] mt-4 mb-6 animate-fade-in animation-delay-100">
            Let's build{" "}
            <span className="font-serif italic font-normal text-white">
              {" "}
              something great.
            </span>
          </h2>
          <p className="text-[var(--color-muted-foreground)] animate-fade-in animation-delay-200">
            Have a project in mind? i'd love to hear about it. Send me a message
            and let's discuss how we can work together.
          </p>
        </div>

        {/* Contact form */}
        <div className=" max-w-2xl mx-auto">
          <div className="glass p-8 rounded-3xl border border-[var(--color-primary)] animate-fade-in animation-delay-300 ">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Your name..."
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)]  focus:border-[var(--color-primary)]  focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-all "
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="Your@email.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)]  focus:border-[var(--color-primary)]  focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-all "
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  placeholder="Your message..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full resize-none px-4 py-3 bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)]  focus:border-[var(--color-primary)]  focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-all "
                />
              </div>
              <Button
                className="w-full"
                type="submit"
                size="lg"
                disable={isLoading}
              >
                {isLoading ? (
                  <>Sending...</>
                ) : (
                  <>
                    send Message <Send className="w-5 h-5" />
                  </>
                )}
              </Button>

              {submitStatus.type && (
                <div
                  className={`flex items-center gaps-3 p-4 rounded-xl ${
                    submitStatus.type === "success"
                      ? "bg-[var(--color-primary)] border border-green-500/20 text-gray-400"
                      : "bg-red-500/10 border border-red-500/20 text-red-400"
                  }`}
                >
                  {submitStatus.type === "success" ? (
                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  )}
                  <p className="text-sm"> {submitStatus.message} </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contacts;
