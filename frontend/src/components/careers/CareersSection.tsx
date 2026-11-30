import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  FileText,
  Info,
  Send,
  Trash2,
  Upload,
} from 'lucide-react';
import { careersData } from '../../data/careersData';
import { RevealOnScroll } from '../common/RevealOnScroll';
import { SectionHeader } from '../common/SectionHeader';

interface CareerFormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  position?: string;
  message?: string;
  cvFile?: string;
}

export function CareersSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [position, setPosition] = useState(careersData.positions[0]?.title ?? '');
  const [message, setMessage] = useState('');
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<CareerFormErrors>({});
  const [backendNotice, setBackendNotice] = useState(false);

  const formRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleApplyClick = (roleTitle: string) => {
    setPosition(roleTitle);
    setBackendNotice(false);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) {
      setCvFile(null);
      return;
    }

    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setErrors((prev) => ({
        ...prev,
        cvFile: 'Solo se admite archivo en formato PDF.',
      }));
      setCvFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        cvFile: 'El archivo PDF no debe superar los 5 MB.',
      }));
      setCvFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setErrors((prev) => ({ ...prev, cvFile: undefined }));
    setCvFile(file);
  };

  const validate = (): boolean => {
    const next: CareerFormErrors = {};
    if (fullName.trim().length < 4) {
      next.fullName = 'Ingresa tus nombres y apellidos completos.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Ingresa un correo electrónico válido.';
    }
    if (phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Ingresa un número de celular válido.';
    }
    if (!position.trim()) {
      next.position = 'Selecciona el puesto de interés.';
    }
    if (message.trim().length < 10) {
      next.message = 'Escribe una breve presentación o disponibilidad (mínimo 10 caracteres).';
    }
    if (!cvFile) {
      next.cvFile = 'Adjunta tu CV en formato PDF.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setBackendNotice(false);
    if (!validate()) return;

    // No simulamos almacenamiento ni envío real al no existir backend
    setBackendNotice(true);
  };

  return (
    <section id="trabaja-con-nosotros" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeader
            badge="Trabaja con nosotros"
            title={careersData.title}
            subtitle={careersData.description}
          />
        </RevealOnScroll>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Photo + Opportunities */}
          <RevealOnScroll className="space-y-6 lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-md">
              <img
                src="/images/about-team.jpg"
                alt="Equipo de trabajo colaborando en el centro de operaciones de MULTICALL LEDS S.A.C."
                className="aspect-[16/10] w-full object-cover object-center"
              />
              <div className="bg-white p-6">
                <h3 className="font-display text-lg font-bold text-navy-950">
                  Oportunidades laborales
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {careersData.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              {careersData.positions.map((job) => (
                <div
                  key={job.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 transition hover:border-sky-300 hover:bg-white sm:flex-row sm:items-center"
                >
                  <div>
                    <span className="text-[11px] font-semibold tracking-wider text-sky-700 uppercase">
                      {job.area}
                    </span>
                    <h4 className="mt-1 font-display text-base font-bold text-navy-950">
                      {job.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{job.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleApplyClick(job.title)}
                    className="shrink-0 rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-sky-600"
                  >
                    Postular
                  </button>
                </div>
              ))}
            </div>
          </RevealOnScroll>

          {/* Visual Application Form */}
          <RevealOnScroll delayMs={100} className="lg:col-span-6">
            <div
              ref={formRef}
              className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-navy-950/5 sm:p-9"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-sky-600 uppercase">
                    Formulario visual de postulación
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-navy-950">
                    Envía tu perfil
                  </h3>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
                  <Briefcase className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-sky-100 bg-sky-50/70 p-3.5 text-xs text-slate-700">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                <span>
                  Este portal es únicamente frontend. El envío y almacenamiento automático de
                  postulaciones se habilitará cuando se conecte un servicio receptor autorizado.
                </span>
              </div>

              {backendNotice && (
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950 sm:text-sm">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <div>
                    <p className="font-semibold">
                      Validación completa — Envío aún no habilitado
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-amber-900">
                      Tus datos y CV fueron validados correctamente en pantalla, pero este sitio
                      no cuenta con un backend propio para almacenar o enviar archivos. Contáctanos
                      por nuestros canales oficiales una vez habilitados.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="careers-fullname"
                    className="block text-sm font-semibold text-navy-950"
                  >
                    Nombres y apellidos
                  </label>
                  <input
                    id="careers-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ej. Carlos Eduardo Mendoza"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sky-500 focus:bg-white focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="careers-email"
                      className="block text-sm font-semibold text-navy-950"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="careers-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="correo@ejemplo.com"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sky-500 focus:bg-white focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="careers-phone"
                      className="block text-sm font-semibold text-navy-950"
                    >
                      Número de celular
                    </label>
                    <input
                      id="careers-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ej. 999 999 999"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sky-500 focus:bg-white focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="careers-position"
                    className="block text-sm font-semibold text-navy-950"
                  >
                    Puesto de interés
                  </label>
                  <select
                    id="careers-position"
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sky-500 focus:bg-white focus:outline-none"
                  >
                    {careersData.positions.map((job) => (
                      <option key={job.id} value={job.title}>
                        {job.title}
                      </option>
                    ))}
                  </select>
                  {errors.position && (
                    <p className="mt-1 text-xs text-rose-600">{errors.position}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="careers-message"
                    className="block text-sm font-semibold text-navy-950"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="careers-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Cuéntanos brevemente tu experiencia o disponibilidad horaria..."
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sky-500 focus:bg-white focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-rose-600">{errors.message}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="careers-cv"
                    className="block text-sm font-semibold text-navy-950"
                  >
                    Adjuntar CV (PDF)
                  </label>
                  <div className="mt-1.5">
                    {!cvFile ? (
                      <label
                        htmlFor="careers-cv"
                        className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 px-4 py-5 text-center transition hover:border-sky-400 hover:bg-sky-50/40"
                      >
                        <Upload className="h-5 w-5 text-sky-600" />
                        <span className="mt-1.5 text-sm font-semibold text-navy-900">
                          Seleccionar archivo PDF
                        </span>
                        <span className="text-xs text-slate-500">Tamaño máximo: 5 MB</span>
                        <input
                          ref={fileInputRef}
                          id="careers-cv"
                          type="file"
                          accept=".pdf,application/pdf"
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                      </label>
                    ) : (
                      <div className="flex items-center justify-between gap-3 rounded-2xl border border-sky-200 bg-sky-50/70 px-4 py-3">
                        <div className="flex items-center gap-2.5 truncate">
                          <FileText className="h-5 w-5 shrink-0 text-sky-600" />
                          <span className="truncate text-sm font-medium text-navy-950">
                            {cvFile.name}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setCvFile(null);
                            if (fileInputRef.current) fileInputRef.current.value = '';
                          }}
                          aria-label="Quitar CV"
                          className="rounded-lg p-1 text-slate-500 hover:bg-white hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                  {errors.cvFile && (
                    <p className="mt-1 text-xs text-rose-600">{errors.cvFile}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 to-sky-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:from-navy-800 hover:to-sky-500"
                >
                  <Send className="h-4 w-4" />
                  Postular
                </button>
              </form>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
