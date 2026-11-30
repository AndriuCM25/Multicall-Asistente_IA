import { Globe, Headphones, Mail, MapPin, Phone } from 'lucide-react';
import { companyData } from '../../data/companyData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/20">
                <Headphones className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-white">
                  {companyData.legalName}
                </p>
                <p className="text-xs text-sky-400">Contact Center &amp; Atención al Cliente</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Conectamos personas, creamos oportunidades. Soluciones empresariales de atención al
              cliente, soporte y gestión comercial.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold tracking-wider text-white uppercase">
              Navegación
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#inicio" className="transition hover:text-sky-400">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#nosotros" className="transition hover:text-sky-400">
                  Nosotros
                </a>
              </li>
              <li>
                <a href="#servicios" className="transition hover:text-sky-400">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#campanas" className="transition hover:text-sky-400">
                  Campañas
                </a>
              </li>
              <li>
                <a href="#promociones" className="transition hover:text-sky-400">
                  Promociones
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold tracking-wider text-white uppercase">
              Contacto
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>{companyData.contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>{companyData.contact.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>{companyData.contact.location}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold tracking-wider text-white uppercase">
              Redes sociales
            </h3>
            <p className="mt-4 flex items-center gap-2 text-xs text-slate-400">
              <Globe className="h-4 w-4 text-sky-400" />
              Enlaces corporativos configurables:
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {companyData.contact.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  title={`${social.name} (${social.status})`}
                  className="rounded-lg border border-slate-800 bg-navy-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-500/50 hover:text-sky-300"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {year} {companyData.legalName}. Todos los derechos reservados.
          </p>
          <p>Integración frontend modular preparada para Microsoft Azure AI Foundry.</p>
        </div>
      </div>
    </footer>
  );
}
