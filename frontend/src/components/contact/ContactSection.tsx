import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Building2,
  Clock,
  Globe,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { companyData } from '../../data/companyData';
import { RevealOnScroll } from '../common/RevealOnScroll';
import { SectionHeader } from '../common/SectionHeader';

interface ContactErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [backendNotice, setBackendNotice] = useState(false);

  const validate = (): boolean => {
    const next: ContactErrors = {};
    if (fullName.trim().length < 3) {
      next.fullName = 'Ingresa tu nombre completo.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Ingresa un correo electrónico válido.';
    }
    if (subject.trim().length < 3) {
      next.subject = 'Ingresa el asunto de tu consulta.';
    }
    if (message.trim().length < 10) {
      next.message = 'Escribe un mensaje de al menos 10 caracteres.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setBackendNotice(false);
    if (!validate()) return;
    setBackendNotice(true);
  };

  return (
    <section id="contacto" className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeader
            badge="Contacto"
            title="Canales de atención corporativa"
            subtitle="Medios de contacto editables de MULTICALL LEDS S.A.C. y formulario visual para consultas."
          />
        </RevealOnScroll>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <RevealOnScroll className="lg:col-span-5">
            <div className="h-full rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 p-8 text-white shadow-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/20 text-sky-300">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold">{companyData.legalName}</h3>
                  <p className="text-xs text-sky-300">Datos editables</p>
                </div>
              </div>

              <div className="mt-8 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      Correo empresarial
                    </p>
                    <p className="mt-0.5 text-slate-100">{companyData.contact.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      Teléfono
                    </p>
                    <p className="mt-0.5 text-slate-100">{companyData.contact.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      Ubicación
                    </p>
                    <p className="mt-0.5 text-slate-100">{companyData.contact.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      Horario
                    </p>
                    <p className="mt-0.5 text-slate-100">{companyData.contact.schedule}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-300 uppercase">
                  <Globe className="h-4 w-4" />
                  Redes sociales configurables
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {companyData.contact.socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      title={`${social.name} (${social.status})`}
                      className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-sky-400/50 hover:bg-white/10"
                    >
                      {social.name}
                    </a>
                  ))}
                </div>
                <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
                  {companyData.contact.isEditableNotice}
                </p>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={100} className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-9">
              <h3 className="font-display text-2xl font-bold text-navy-950">
                Formulario de contacto
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Espacio visual preparado para recibir consultas comerciales o corporativas.
              </p>

              <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-sky-100 bg-sky-50/70 p-3.5 text-xs text-slate-700">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                <span>
                  Proyecto exclusivamente frontend: el envío automático de formularios se habilitará
                  al conectar un servicio de correo o integración externa autorizada.
                </span>
              </div>

              {backendNotice && (
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950 sm:text-sm">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <div>
                    <p className="font-semibold">
                      Formulario validado — Envío automático no habilitado
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-amber-900">
                      Los campos cumplen con la validación, pero el envío remoto no está conectado
                      en esta versión sin backend.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-fullname"
                      className="block text-sm font-semibold text-navy-950"
                    >
                      Nombre completo
                    </label>
                    <input
                      id="contact-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Tu nombre"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sky-500 focus:bg-white focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-navy-950"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nombre@empresa.com"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sky-500 focus:bg-white focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-semibold text-navy-950"
                  >
                    Asunto
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Motivo de tu consulta"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sky-500 focus:bg-white focus:outline-none"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-rose-600">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-navy-950"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Escribe aquí tu consulta..."
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sky-500 focus:bg-white focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-rose-600">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 to-sky-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:from-navy-800 hover:to-sky-500"
                >
                  <Send className="h-4 w-4" />
                  Enviar mensaje
                </button>
              </form>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
