import Link from "next/link";
import CompactPageHero from "@/components/common/CompactPageHero";
import {
  CreditCard,
  Smartphone,
  Landmark,
  ShieldAlert,
  FileText,
  Download,
  Phone,
  Mail,
  CheckCircle2,
  ArrowRight,
  QrCode,
  AlertTriangle,
} from "lucide-react";
import { digitalPaymentData } from "@/lib/data/extraPagesData";

export const metadata = {
  title: "Digital Payment Mandate & Online Fee Instructions",
  description:
    "Official Registrar notice and approved online/digital fee payment channels (Google Pay, PhonePe, Cards, Net Banking, My Global App) at BGIEM Jabalpur.",
};

const MODE_ICONS = {
  gpay: Smartphone,
  phonepe: QrCode,
  cards: CreditCard,
  netbanking: Landmark,
};

export default function DigitalPaymentPage() {
  return (
    <div className="bg-[#FFFCF7] text-[#242126]">
      <CompactPageHero
        breadcrumbs={[
          { label: "Admissions", href: "/admissions" },
          { label: "Digital Payment" },
        ]}
        badge="Accounts & Fee Mandate"
        title="Digital Fee Payment"
        subtitle="Official Registrar notice on 100% digital academic and examination fee payments through authorized online channels and the My Global App."
        watermark="CASHLESS"
        pillText="100% Digital"
        cardEyebrow="Accounts & Fee Desk"
        cardTitle="Authorized Channels"
        iconName="CreditCard"
        highlights={[
          {
            value: String(digitalPaymentData.acceptedModes.length),
            label: "Online Modes",
          },
          { value: "0% Cash", label: "Mandate Policy" },
          { value: "My Global", label: "App Portal" },
        ]}
        bottomEdgeColor="text-[#FFFCF7]"
      />

      {/* Strict No-Cash Mandate Banner */}
      <section className="py-14 lg:py-20 border-b border-[#C5A15B]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="relative overflow-hidden rounded-3xl border-2 border-[#A30D2D]/30 bg-white p-6 sm:p-10 shadow-xl">
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#720D27] via-[#C5A15B] to-[#720D27]" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9EDEF] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#A30D2D]">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    Official Registrar Notice
                  </span>
                  <span className="text-xs font-bold text-[#8C6A22]">
                    {digitalPaymentData.hindiNoticeTitle}
                  </span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12395B]">
                  {digitalPaymentData.noticeTitle}
                </h2>

                <p className="text-sm leading-relaxed text-[#242126]">
                  {digitalPaymentData.mandateSummary}
                </p>

                <blockquote className="rounded-2xl border-l-4 border-[#A30D2D] bg-[#FAF8F8] p-4 text-xs sm:text-sm leading-relaxed text-gray-700">
                  {digitalPaymentData.hindiSummary}
                </blockquote>

                <div className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3.5 text-xs text-rose-900">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-rose-600 mt-0.5" />
                  <div>
                    <p className="font-bold">Strict No-Cash Policy</p>
                    <p className="mt-0.5">
                      Ensure all academic and examination fees are remitted
                      exclusively via digital modes. Cash payments are not
                      accepted under any circumstances.
                    </p>
                  </div>
                </div>
              </div>

              {/* Official PDF Download Box */}
              <div className="lg:col-span-4 rounded-2xl border border-[#C5A15B]/45 bg-gradient-to-br from-[#2A050F] via-[#720D27] to-[#8A0A22] p-6 text-white space-y-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6C677]/20 text-[#F7E3A8] border border-[#E6C677]/40">
                  <FileText className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#F7E3A8]">
                    Signed Circular
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-bold">
                    Official Digital Payment Notice (PDF)
                  </h3>
                  <p className="mt-2 text-xs text-white/85 leading-relaxed">
                    Issued by the {digitalPaymentData.issuingAuthority}.
                  </p>
                </div>
                <a
                  href={digitalPaymentData.officialPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-4 py-3 text-xs font-extrabold text-[#2A050F] shadow-lg hover:opacity-95"
                >
                  <Download className="h-4 w-4" />
                  View / Download Notice PDF
                </a>
              </div>
            </div>
          </div>

          {/* 4 Approved Digital Modes */}
          <div className="space-y-6">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#A30D2D]">
                Authorized Channels
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-4xl font-bold text-[#12395B]">
                Accepted Online Payment Modes
              </h2>
              <p className="mt-2 text-sm text-[#77727A]">
                {digitalPaymentData.appHighlight}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {digitalPaymentData.acceptedModes.map((mode) => {
                const Icon = MODE_ICONS[mode.id] || CreditCard;
                return (
                  <div
                    key={mode.id}
                    className="rounded-2xl border border-[#C5A15B]/35 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#A30D2D]/40 hover:shadow-xl flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F9EDEF] text-[#A30D2D]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full bg-[#FBF3E3] px-2.5 py-0.5 text-[10px] font-bold text-[#8C6A22]">
                          {mode.badge}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#242126]">
                        {mode.name}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#77727A]">
                        {mode.desc}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Authorized Mode
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Embedded PDF Preview + Fees Counter Contact */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 overflow-hidden rounded-3xl border border-[#C5A15B]/40 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3.5">
                <span className="text-xs font-bold text-[#12395B]">
                  Document Preview — digital_payment.pdf
                </span>
                <a
                  href={digitalPaymentData.officialPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#A30D2D] hover:underline"
                >
                  Open Fullscreen
                </a>
              </div>
              <iframe
                src={digitalPaymentData.officialPdf}
                title="BGIEM Digital Payment Mandate Notice PDF"
                className="h-[480px] w-full bg-gray-50"
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl border border-[#C5A15B]/35 bg-white p-7 shadow-sm space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#12395B]">
                  Fees Counter &amp; Accounts Helpdesk
                </h3>
                <p className="text-xs leading-relaxed text-[#77727A]">
                  {digitalPaymentData.supportDesk.note}
                </p>
                <div className="space-y-3 text-xs pt-2">
                  <p className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-[#A30D2D]" />
                    <a
                      href={`tel:${digitalPaymentData.supportDesk.phone}`}
                      className="font-bold hover:text-[#A30D2D]"
                    >
                      {digitalPaymentData.supportDesk.phone} /{" "}
                      {digitalPaymentData.supportDesk.altPhone}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-[#A30D2D]" />
                    <a
                      href={`mailto:${digitalPaymentData.supportDesk.email}`}
                      className="font-bold hover:text-[#A30D2D]"
                    >
                      {digitalPaymentData.supportDesk.email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="rounded-3xl border border-[#C5A15B]/35 bg-[#FAF8F8] p-7 space-y-4">
                <h3 className="font-serif text-lg font-bold text-[#242126]">
                  Related Fee Resources
                </h3>
                <div className="space-y-2.5 text-xs">
                  <Link
                    href="/admissions/fees"
                    className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 font-bold hover:border-[#A30D2D] hover:text-[#A30D2D] transition-colors"
                  >
                    <span>AFRC Fee Structure &amp; Scholarships</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/admissions/education-loan"
                    className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 font-bold hover:border-[#A30D2D] hover:text-[#A30D2D] transition-colors"
                  >
                    <span>Education Loan Assistance</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

