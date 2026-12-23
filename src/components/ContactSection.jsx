import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import emailjs from "emailjs-com"; // Importa EmailJS
import { useLanguage } from "@/i18n/useLanguage";

export const ContactSection = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    emailjs
      .sendForm(
        "service_fx4wgs6",   // 🔹 Coloque aqui o Service ID
        "template_1phicem",  // 🔹 Coloque aqui o Template ID
        e.target,
        "x5JhfuJ7WzZMI5nSv"    // 🔹 Coloque aqui a Public Key
      )
      .then(
        () => {
          toast({
            title: t({ en: "Message sent!", pt: "Mensagem enviada!" }),
            description: t({
              en: "Thank you for your message. I'll get back to you soon.",
              pt: "Obrigado pela mensagem. Responderei em breve.",
            }),
          });
          e.target.reset();
          setIsSubmitting(false);
        },
        (error) => {
          toast({
            title: t({ en: "Error sending message", pt: "Erro ao enviar a mensagem" }),
            description: t({
              en: "Please try again later.",
              pt: "Tente novamente mais tarde.",
            }),
          });
          console.error("EmailJS Error:", error);
          setIsSubmitting(false);
        }
      );
  };

  return (
    <section id="contact" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {t({ en: "Get In", pt: "Entre em" })}{" "}
          <span className="text-primary">{t({ en: "Touch", pt: "Contato" })}</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          {t({
            en: "Have a project in mind or want to collaborate? Feel free to reach out. I'm always open to discussing new opportunities.",
            pt: "Tem um projeto em mente ou quer colaborar? Fique à vontade para entrar em contato. Estou sempre aberto a novas oportunidades.",
          })}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Lado esquerdo */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold mb-6">
              {t({ en: "Contact Information", pt: "Informações de Contato" })}
            </h3>

            <div className="space-y-6 justify-center">
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">{t({ en: "Email", pt: "E-mail" })}</h4>
                  <a
                    href="mailto:marcus.vva12@gmail.com"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    marcus.vva12@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">{t({ en: "Location", pt: "Localização" })}</h4>
                  <span className="text-muted-foreground">
                    {t({ en: "Belo Horizonte, MG, Brazil", pt: "Belo Horizonte, MG, Brasil" })}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <h4 className="font-medium mb-4">
                {t({ en: "Connect With Me", pt: "Conecte-se Comigo" })}
              </h4>
              <div className="flex space-x-4 justify-center">
                <a
                  href="https://www.linkedin.com/in/marcus-vinicius-alves-101a31234"
                  target="_blank"
                >
                  <Linkedin />
                </a>
                <a href="https://www.instagram.com/marcus.vva/" target="_blank">
                  <Instagram />
                </a>
              </div>
            </div>
          </div>

          {/* Formulário */}
          <div className="bg-card p-8 rounded-lg shadow-xs">
            <h3 className="text-2xl font-semibold mb-6">
              {t({ en: "Send a Message", pt: "Envie uma Mensagem" })}
            </h3>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  {t({ en: "Your Name", pt: "Seu Nome" })}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name" // 🔹 Nome precisa bater com o campo do EmailJS
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                  placeholder="Marcus Alves..."
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  {t({ en: "Your Email", pt: "Seu E-mail" })}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email" // 🔹 Nome precisa bater com o campo do EmailJS
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                  placeholder="joao@gmail.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  {t({ en: "Your Message", pt: "Sua Mensagem" })}
                </label>
                <textarea
                  id="message"
                  name="message" // 🔹 Nome precisa bater com o campo do EmailJS
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary resize-none"
                  placeholder={t({
                    en: "Hello, I'd like to talk about...",
                    pt: "Olá, gostaria de conversar sobre...",
                  })}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  "cosmic-button w-full flex items-center justify-center gap-2"
                )}
              >
                {isSubmitting
                  ? t({ en: "Sending...", pt: "Enviando..." })
                  : t({ en: "Send Message", pt: "Enviar Mensagem" })}
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
