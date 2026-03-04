"use client";

import Image from "next/image";
import { useState } from "react";
import { MapDock } from "./components/map-dock";

const businessName = "PT Primaniyarta Sejahtera Abadi";
const address = "Jl. Duri Kosambi Raya No.111, Cengkareng, Jakarta Barat 11750";
const phone = "+62 21 5414534";
const email = "vitrissiane@yahoo.com";
const services = [
  "Corporate Uniform Manufacturing",
  "Government Uniforms",
  "Healthcare Uniforms",
  "Safety & Engineering Workwear",
  "Hotel & Restaurant Uniforms",
  "School Uniforms",
  "Custom Apparel",
  "Garment Accessories",
];
const testimonials: { quote: string; author: string }[] = [];
const galleryImages: { src: string; alt: string }[] = [];
const googleMapsLink = "https://maps.google.com/?q=Jl+Duri+Kosambi+Raya+No+111+Cengkareng+Jakarta";

const content = {
  en: {
    brandLine: "Garment Manufacturer & Uniform Supplier",
    contactSales: "Contact Sales",
    langToggle: "Bahasa Indonesia",
    hero: {
      badge: "Since 2000",
      title: "Premium Garment Manufacturing & Uniform Solutions",
      subtitle:
        "Trusted Indonesian garment manufacturer producing high-quality corporate uniforms, apparel, and customized garments for organizations since 2000.",
      ctaQuote: "Request Quote",
      ctaContact: "Contact Us",
      chips: ["Government & Corporate Clients", "35,000-40,000 pcs/month", "Woven & Knitted Apparel Specialist"],
      imageAlt: "Premium garment factory texture illustration",
      statExperience: "Years of Experience",
      statStaff: "Skilled Staff",
    },
    process: {
      eyebrow: "Garment Workflow",
      title: "From Fabric to Finished Uniform",
      steps: ["Pattern Making", "Cutting", "Sewing", "Finishing", "Quality Control", "Packing & Delivery"],
    },
    services: {
      eyebrow: "Services",
      title: "Clothing Production Capabilities Built for Organizations",
      desc: "Comprehensive garment development and uniform manufacturing tailored to institutional, corporate, and brand requirements.",
      titles: services,
      tags: ["Tailoring", "Institutional", "Medical Apparel", "Hospitality Wear", "Workwear", "Education Uniform", "Custom Pattern", "Accessories"],
      descriptions: [
        "Premium end-to-end uniform production for corporate teams with quality consistency.",
        "PDH, PSH, PDL, and PDU uniforms tailored for agencies and institutional standards.",
        "Durable, comfortable scrubs, coats, and nursing uniforms for demanding medical environments.",
        "Professional attire for front office, service, and hospitality operations.",
        "Functional and compliant workwear engineered for industrial and field teams.",
        "Reliable student uniform production for schools, colleges, and universities.",
        "Custom garment development from pattern making to bulk production.",
        "Hats, scarves, ties, shoes, and hijabs to complete your uniform system.",
      ],
    },
    why: {
      eyebrow: "Why Choose Us",
      title: "Reliable Partner for High-Standard Uniform Programs",
      items: [
        "24+ Years of Experience",
        "Trusted by Government & Corporate Clients",
        "Large Production Capacity (35,000-40,000 pcs/month)",
        "In-house Manufacturing Facility",
        "Customized Design Solutions",
      ],
    },
    facility: {
      eyebrow: "Facility",
      title: "Production Facility",
      desc: "Integrated garment workflow covering pattern, cutting, sewing, finishing, and final quality checks at scale.",
      cards: ["Sewing Lines", "Industrial Sewing Machines", "Skilled Employees", "Pieces / Month Capacity"],
    },
    clients: {
      eyebrow: "Our Clients",
      title: "Trusted by Leading Indonesian Organizations",
      items: [
        { name: "Indonesian Navy", logo: "/images/clients/indonesian-navy.svg" },
        { name: "Indonesian National Armed Forces", logo: "/images/clients/indonesian-armed-forces.svg" },
        { name: "Bank BJB", logo: "/images/clients/bank-bjb.svg" },
        { name: "AXA Mandiri", logo: "/images/clients/axa-mandiri.svg" },
        { name: "Kementerian Perhubungan Republik Indonesia", logo: "/images/clients/ministry-transportation.svg" },
        { name: "Badan Intelijen Negara", logo: "/images/clients/badan-intelijen-negara.svg" },
        { name: "Gulaku", logo: "/images/clients/gulaku.svg" },
        { name: "Softex Indonesia", logo: "/images/clients/softex-indonesia.svg" },
        { name: "Kickers", logo: "/images/clients/kickers.svg" },
        { name: "Lee Cooper", logo: "/images/clients/lee-cooper.svg" },
        { name: "Planet Surf", logo: "/images/clients/planet-surf.svg" },
        { name: "Cool Kids", logo: "/images/clients/cool-kids.svg" },
      ],
    },
    testimonials: {
      eyebrow: "Testimonials",
      title: "What Our Clients Say",
      fallback: [
        {
          quote: "PT Primaniyarta consistently delivers high-quality uniforms for our team. Reliable production and excellent service.",
          author: "Procurement Lead, National Service Organization",
        },
        {
          quote: "Their ability to handle large uniform orders while maintaining quality is impressive.",
          author: "Operations Manager, Financial Institution",
        },
        {
          quote: "Professional manufacturing partner for corporate apparel.",
          author: "HR Director, Regional Enterprise",
        },
      ],
    },
    gallery: {
      eyebrow: "Gallery",
      title: "Uniform & Apparel Portfolio",
      fallback: [
        { src: "/images/gallery-corporate.svg", alt: "Corporate shirt and blazer uniforms" },
        { src: "/images/gallery-medical.svg", alt: "Medical scrubs and doctor coats" },
        { src: "/images/gallery-industrial.svg", alt: "Safety workwear and engineering uniforms" },
        { src: "/images/gallery-factory.svg", alt: "Mass uniform production line" },
        { src: "/images/gallery-stitching.svg", alt: "Stitching and garment finishing detail" },
      ],
    },
    about: {
      eyebrow: "About",
      title: "Over Two Decades of Garment Manufacturing Excellence",
      p1: "PT Primaniyarta Sejahtera Abadi is a locally owned Indonesian garment manufacturer that began operations in 2000. The company specializes in producing high-quality apparel, uniforms, and garment accessories for corporate clients, government institutions, and brands.",
      p2: "With an experienced team, advanced production capabilities, and a commitment to quality, PT Primaniyarta Sejahtera Abadi continues to deliver reliable garment manufacturing solutions for organizations across Indonesia.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Frequently Asked Questions",
      items: [
        {
          q: "What types of uniforms do you manufacture?",
          a: "We produce corporate, government, healthcare, education, hospitality, industrial, security, and custom uniforms, including woven and knitted apparel.",
        },
        {
          q: "Can you produce custom designs?",
          a: "Yes. We support custom designs, fabrics, branding details, and sizing requirements tailored to your organization.",
        },
        {
          q: "What is your minimum order quantity?",
          a: "Minimum order quantity depends on product type and customization level. Contact us with your specifications for a precise quotation.",
        },
        {
          q: "How long does production take?",
          a: "Production lead time varies by order volume and complexity. We provide clear schedules during quotation and planning.",
        },
        {
          q: "Do you supply nationwide in Indonesia?",
          a: "Yes. We serve organizations across Indonesia and coordinate delivery based on project timelines.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Start Your Uniform & Apparel Project",
      addressLabel: "Address",
      phoneLabel: "Phone",
      emailLabel: "Email",
      personLabel: "Contact Person",
      personValue: "Vitris Siane (Director)",
      formAria: "Contact form",
      name: "Name",
      company: "Company",
      message: "Message",
      namePlaceholder: "Your name",
      companyPlaceholder: "Company name",
      emailPlaceholder: "you@company.com",
      messagePlaceholder: "Tell us your uniform requirements",
      submit: "Request a Quote",
    },
    mapDock: {
      ariaLabel: "Location map section",
      title: "Where our office is",
      description:
        "Based in West Jakarta, we support uniform and garment manufacturing projects for organizations across Jakarta and surrounding regions.",
      getDirections: "Get Directions",
      iframeTitle: "PT Primaniyarta Sejahtera Abadi location",
    },
  },
  id: {
    brandLine: "Produsen Garmen & Pemasok Seragam",
    contactSales: "Hubungi Sales",
    langToggle: "English",
    hero: {
      badge: "Sejak 2000",
      title: "Solusi Manufaktur Garmen & Seragam Premium",
      subtitle:
        "Produsen garmen Indonesia terpercaya yang memproduksi seragam korporat, apparel, dan garmen kustom berkualitas tinggi untuk organisasi sejak tahun 2000.",
      ctaQuote: "Minta Penawaran",
      ctaContact: "Hubungi Kami",
      chips: ["Klien Pemerintah & Korporat", "35.000-40.000 pcs/bulan", "Spesialis Apparel Woven & Knitted"],
      imageAlt: "Ilustrasi tekstur pabrik garmen premium",
      statExperience: "Tahun Pengalaman",
      statStaff: "Tenaga Ahli",
    },
    process: {
      eyebrow: "Alur Produksi",
      title: "Dari Kain Menjadi Seragam Siap Pakai",
      steps: ["Pembuatan Pola", "Cutting", "Sewing", "Finishing", "Quality Control", "Packing & Delivery"],
    },
    services: {
      eyebrow: "Layanan",
      title: "Kapabilitas Produksi Busana untuk Kebutuhan Organisasi",
      desc: "Solusi manufaktur garmen dan seragam yang komprehensif untuk kebutuhan institusi, korporasi, dan brand.",
      titles: [
        "Produksi Seragam Korporat",
        "Seragam Pemerintah",
        "Seragam Kesehatan",
        "Wearpack Safety & Engineering",
        "Seragam Hotel & Restoran",
        "Seragam Sekolah",
        "Produksi Apparel Kustom",
        "Aksesoris Garmen",
      ],
      tags: ["Tailoring", "Instansi", "Apparel Medis", "Hospitality Wear", "Workwear", "Seragam Edukasi", "Pola Kustom", "Aksesoris"],
      descriptions: [
        "Produksi seragam premium end-to-end untuk tim korporat dengan kualitas yang konsisten.",
        "Seragam PDH, PSH, PDL, dan PDU yang disesuaikan dengan standar instansi.",
        "Scrubs, jas dokter, dan seragam perawat yang nyaman dan tahan lama untuk lingkungan medis.",
        "Seragam profesional untuk tim front office, pelayanan, dan operasional hospitality.",
        "Pakaian kerja fungsional dan sesuai standar untuk tim industri dan lapangan.",
        "Produksi seragam pelajar dan mahasiswa yang konsisten untuk sekolah dan universitas.",
        "Pengembangan garmen kustom mulai dari pembuatan pola hingga produksi massal.",
        "Topi, syal, dasi, sepatu, dan hijab untuk melengkapi sistem seragam organisasi.",
      ],
    },
    why: {
      eyebrow: "Keunggulan",
      title: "Mitra Andal untuk Program Seragam Berstandar Tinggi",
      items: [
        "Pengalaman 24+ Tahun",
        "Dipercaya Klien Pemerintah & Korporat",
        "Kapasitas Produksi Besar (35.000-40.000 pcs/bulan)",
        "Fasilitas Produksi In-house",
        "Solusi Desain Kustom",
      ],
    },
    facility: {
      eyebrow: "Fasilitas",
      title: "Fasilitas Produksi",
      desc: "Alur kerja garmen terintegrasi dari pola, cutting, sewing, finishing, hingga quality control akhir dalam skala besar.",
      cards: ["Lini Jahit", "Mesin Jahit Industri", "Karyawan Terampil", "Kapasitas / Bulan"],
    },
    clients: {
      eyebrow: "Klien Kami",
      title: "Dipercaya Organisasi Terkemuka di Indonesia",
      items: [
        { name: "Indonesian Navy", logo: "/images/clients/indonesian-navy.svg" },
        { name: "Indonesian National Armed Forces", logo: "/images/clients/indonesian-armed-forces.svg" },
        { name: "Bank BJB", logo: "/images/clients/bank-bjb.svg" },
        { name: "AXA Mandiri", logo: "/images/clients/axa-mandiri.svg" },
        { name: "Indonesian Ministry of Transportation", logo: "/images/clients/ministry-transportation.svg" },
        { name: "Badan Intelijen Negara", logo: "/images/clients/badan-intelijen-negara.svg" },
        { name: "Gulaku", logo: "/images/clients/gulaku.svg" },
        { name: "Softex Indonesia", logo: "/images/clients/softex-indonesia.svg" },
        { name: "Kickers", logo: "/images/clients/kickers.svg" },
        { name: "Lee Cooper", logo: "/images/clients/lee-cooper.svg" },
        { name: "Planet Surf", logo: "/images/clients/planet-surf.svg" },
        { name: "Cool Kids", logo: "/images/clients/cool-kids.svg" },
      ],
    },
    testimonials: {
      eyebrow: "Testimoni",
      title: "Pendapat Klien Kami",
      fallback: [
        {
          quote: "PT Primaniyarta secara konsisten menghadirkan seragam berkualitas tinggi untuk tim kami. Produksi andal dan layanan sangat baik.",
          author: "Kepala Pengadaan, Organisasi Layanan Nasional",
        },
        {
          quote: "Kemampuan mereka menangani pesanan seragam dalam jumlah besar sambil menjaga kualitas sangat mengesankan.",
          author: "Manajer Operasional, Institusi Keuangan",
        },
        {
          quote: "Mitra manufaktur yang profesional untuk kebutuhan apparel korporat.",
          author: "Direktur HR, Perusahaan Regional",
        },
      ],
    },
    gallery: {
      eyebrow: "Galeri",
      title: "Portofolio Seragam & Apparel",
      fallback: [
        { src: "/images/gallery-corporate.svg", alt: "Seragam kemeja dan blazer korporat" },
        { src: "/images/gallery-medical.svg", alt: "Scrubs medis dan jas dokter" },
        { src: "/images/gallery-industrial.svg", alt: "Wearpack safety dan seragam engineering" },
        { src: "/images/gallery-factory.svg", alt: "Lini produksi seragam skala besar" },
        { src: "/images/gallery-stitching.svg", alt: "Detail jahitan dan finishing garmen" },
      ],
    },
    about: {
      eyebrow: "Tentang Kami",
      title: "Lebih dari Dua Dekade Keunggulan Manufaktur Garmen",
      p1: "PT Primaniyarta Sejahtera Abadi adalah produsen garmen lokal Indonesia yang mulai beroperasi pada tahun 2000. Perusahaan ini berfokus pada produksi apparel, seragam, dan aksesoris garmen berkualitas tinggi untuk klien korporasi, institusi pemerintah, dan brand.",
      p2: "Dengan tim berpengalaman, kapabilitas produksi yang kuat, serta komitmen terhadap kualitas, PT Primaniyarta Sejahtera Abadi terus menghadirkan solusi manufaktur garmen yang andal bagi organisasi di seluruh Indonesia.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Pertanyaan yang Sering Diajukan",
      items: [
        {
          q: "Jenis seragam apa saja yang Anda produksi?",
          a: "Kami memproduksi seragam korporat, pemerintah, kesehatan, pendidikan, hospitality, industri, keamanan, dan seragam kustom, termasuk apparel woven dan knitted.",
        },
        {
          q: "Apakah bisa memproduksi desain kustom?",
          a: "Ya. Kami mendukung kebutuhan desain kustom, pilihan bahan, detail branding, dan ukuran sesuai kebutuhan organisasi Anda.",
        },
        {
          q: "Berapa minimum order quantity (MOQ)?",
          a: "MOQ bergantung pada jenis produk dan tingkat kustomisasi. Hubungi kami dengan spesifikasi Anda untuk mendapatkan penawaran yang akurat.",
        },
        {
          q: "Berapa lama waktu produksi?",
          a: "Lead time produksi bervariasi berdasarkan volume dan kompleksitas pesanan. Jadwal produksi akan kami sampaikan dengan jelas saat proses penawaran.",
        },
        {
          q: "Apakah melayani pengiriman ke seluruh Indonesia?",
          a: "Ya. Kami melayani organisasi di seluruh Indonesia dan mengatur pengiriman sesuai timeline proyek.",
        },
      ],
    },
    contact: {
      eyebrow: "Kontak",
      title: "Mulai Proyek Seragam & Apparel Anda",
      addressLabel: "Alamat",
      phoneLabel: "Telepon",
      emailLabel: "Email",
      personLabel: "Narahubung",
      personValue: "Vitris Siane (Direktur)",
      formAria: "Form kontak",
      name: "Nama",
      company: "Perusahaan",
      message: "Pesan",
      namePlaceholder: "Nama Anda",
      companyPlaceholder: "Nama perusahaan",
      emailPlaceholder: "anda@perusahaan.com",
      messagePlaceholder: "Sampaikan kebutuhan seragam Anda",
      submit: "Minta Penawaran",
    },
    mapDock: {
      ariaLabel: "Bagian peta lokasi",
      title: "Lokasi kantor kami",
      description:
        "Berbasis di Jakarta Barat, kami melayani proyek manufaktur seragam dan garmen untuk organisasi di Jakarta dan wilayah sekitarnya.",
      getDirections: "Petunjuk Arah",
      iframeTitle: "Lokasi PT Primaniyarta Sejahtera Abadi",
    },
  },
} as const;

const productionCards = [
  { value: "3", image: "/images/factory-lines.svg" },
  { value: "125", image: "/images/factory-machines.svg" },
  { value: "170", image: "/images/factory-team.svg" },
  { value: "35K-40K", image: "/images/factory-capacity.svg" },
];

type Locale = keyof typeof content;

function SectionTitle({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#a27c2d] uppercase">{eyebrow}</p>
      <h2 className="text-balance text-3xl leading-tight font-semibold text-[#0e2448] md:text-4xl">{title}</h2>
      {desc ? <p className="mx-auto mt-4 max-w-2xl text-pretty text-[#4f555f]">{desc}</p> : null}
    </div>
  );
}

export default function Home() {
  const [locale, setLocale] = useState<Locale>("id");
  const t = content[locale];

  const testimonialItems = testimonials.length > 0 ? testimonials : t.testimonials.fallback;
  const galleryItems = galleryImages.length > 0 ? galleryImages : t.gallery.fallback;

  return (
    <>
      <main lang={locale === "id" ? "id" : "en"} className="relative overflow-x-clip bg-[#f7f7f4] text-[#222831]">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(177,137,58,0.13),transparent_36%),radial-gradient(circle_at_80%_0%,rgba(9,31,68,0.08),transparent_28%)]" />

        <header className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-5 md:px-6">
          <div>
            <p className="text-lg font-semibold tracking-tight text-[#0e2448]">{businessName}</p>
            <p className="text-xs tracking-wider text-[#6b7078] uppercase">{t.brandLine}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLocale((prev) => (prev === "en" ? "id" : "en"))}
              className="rounded-full border border-[#d4c7a4] bg-white px-4 py-2 text-sm font-medium text-[#0e2448] shadow-sm transition hover:-translate-y-0.5"
              aria-label="Toggle language"
            >
              {t.langToggle}
            </button>
            <a
              href={`mailto:${email}`}
              className="rounded-full border border-[#d4c7a4] bg-white px-5 py-2 text-sm font-medium text-[#0e2448] shadow-sm transition hover:-translate-y-0.5"
            >
              {t.contactSales}
            </a>
          </div>
        </header>

        <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-10 pb-16 md:grid-cols-2 md:px-6 md:pt-20">
          <div className="animate-rise">
            <p className="mb-4 inline-flex rounded-full border border-[#e8dcc3] bg-white/90 px-3 py-1 text-xs font-semibold tracking-[0.17em] text-[#a27c2d] uppercase">
              {t.hero.badge}
            </p>
            <h1 className="text-balance text-4xl leading-tight font-semibold text-[#0e2448] md:text-6xl">{t.hero.title}</h1>
            <p className="mt-5 max-w-xl text-lg text-[#4f555f]">{t.hero.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-full bg-[#0e2448] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0e2448]/20 transition hover:-translate-y-0.5">
                {t.hero.ctaQuote}
              </a>
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="rounded-full border border-[#d4c7a4] bg-white px-6 py-3 text-sm font-semibold text-[#0e2448] transition hover:bg-[#faf7ef]">
                {t.hero.ctaContact}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-4 text-sm text-[#5f6570]">
              {t.hero.chips.map((chip) => (
                <span key={chip} className="rounded-full bg-white px-4 py-2 shadow-sm">
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <div className="animate-float relative rounded-[2rem] border border-[#e4e4de] bg-gradient-to-br from-[#fefefe] via-[#f4f4ef] to-[#ece9e1] p-6 shadow-[0_30px_65px_rgba(18,35,67,0.15)]">
            <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-gradient-to-br from-[#ccb173] to-[#f0dfba] opacity-70 blur-2xl" />
            <div className="rounded-[1.5rem] border border-white/80 bg-white/80 p-5 backdrop-blur">
              <Image src="/images/hero-fabric.svg" alt={t.hero.imageAlt} width={760} height={560} className="h-auto w-full rounded-xl" priority />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-2xl font-semibold text-[#0e2448]">24+</p>
                <p className="text-sm text-[#5d6470]">{t.hero.statExperience}</p>
              </div>
              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-2xl font-semibold text-[#0e2448]">170</p>
                <p className="text-sm text-[#5d6470]">{t.hero.statStaff}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-8 md:px-6 md:pb-12">
          <SectionTitle eyebrow={t.process.eyebrow} title={t.process.title} />
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {t.process.steps.map((step, index) => (
              <div key={step} className="rounded-2xl border border-[#e7e3d7] bg-white px-4 py-3 text-center shadow-sm">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#a27c2d] uppercase">Step {index + 1}</p>
                <p className="mt-1 text-sm font-semibold text-[#1b3459]">{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-4 py-16 md:px-6">
          <SectionTitle eyebrow={t.services.eyebrow} title={t.services.title} desc={t.services.desc} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.services.titles.map((service, index) => (
              <article key={service} className="group rounded-3xl border border-[#e7e7e0] bg-white p-5 shadow-[0_12px_40px_rgba(13,34,69,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(13,34,69,0.13)]">
                <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#122d57] to-[#355a91] text-white">
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <p className="mb-2 inline-flex rounded-full border border-[#e6dcc5] bg-[#faf7ef] px-3 py-1 text-[11px] font-semibold tracking-wide text-[#9a7933]">
                  {t.services.tags[index]}
                </p>
                <h3 className="text-lg font-semibold text-[#0e2448]">{service}</h3>
                <p className="mt-2 text-sm text-[#5a616d]">{t.services.descriptions[index]}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
          <SectionTitle eyebrow={t.why.eyebrow} title={t.why.title} />
          <div className="grid gap-4 md:grid-cols-5">
            {t.why.items.map((item) => (
              <div key={item} className="rounded-2xl border border-[#e6e3d7] bg-white p-4 text-center shadow-sm">
                <p className="text-sm font-semibold text-[#1a3159]">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
          <SectionTitle eyebrow={t.facility.eyebrow} title={t.facility.title} desc={t.facility.desc} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {productionCards.map((item, index) => (
              <article key={item.value + t.facility.cards[index]} className="overflow-hidden rounded-3xl border border-[#e5e5df] bg-white shadow-[0_18px_40px_rgba(14,36,72,0.1)]">
                <Image src={item.image} alt={t.facility.cards[index]} width={560} height={360} className="h-36 w-full object-cover" />
                <div className="p-5">
                  <p className="text-3xl font-semibold text-[#0e2448]">{item.value}</p>
                  <p className="text-sm text-[#5c6370]">{t.facility.cards[index]}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
          <SectionTitle eyebrow={t.clients.eyebrow} title={t.clients.title} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {t.clients.items.map((client) => {
              const note = "note" in client ? client.note : undefined;
              return (
                <article key={client.name} className="rounded-2xl border border-[#e7e4d8] bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="overflow-hidden rounded-xl border border-[#ece8db] bg-[#fcfcfa]">
                    <Image
                      src={client.logo}
                      alt={`${client.name} logo`}
                      width={520}
                      height={220}
                      className="h-24 w-full object-contain p-2"
                    />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-[#1b3459]">{client.name}</p>
                  {typeof note === "string" ? <p className="mt-1 text-xs text-[#6a707b]">{note}</p> : null}
                </article>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
          <SectionTitle eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />
          <div className="grid gap-5 md:grid-cols-3">
            {testimonialItems.map((item, index) => (
              <blockquote key={`${item.quote}-${index}`} className="rounded-3xl border border-[#e6e5de] bg-white p-6 shadow-sm">
                <p className="text-[#24324b]">&ldquo;{item.quote}&rdquo;</p>
                <footer className="mt-4 text-sm font-semibold text-[#0e2448]">{item.author}</footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
          <SectionTitle eyebrow={t.gallery.eyebrow} title={t.gallery.title} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item, index) => (
              <figure key={`${item.alt}-${index}`} className={`group overflow-hidden rounded-3xl border border-[#e8e7e0] bg-white shadow-sm ${index === 0 ? "lg:col-span-2" : ""}`}>
                <Image src={item.src} alt={item.alt} width={760} height={520} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
                <figcaption className="px-4 py-3 text-sm text-[#384860]">{item.alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
          <SectionTitle eyebrow={t.about.eyebrow} title={t.about.title} />
          <div className="rounded-3xl border border-[#e4e0d2] bg-white p-8 shadow-[0_20px_45px_rgba(15,34,66,0.08)]">
            <p className="text-pretty leading-relaxed text-[#48505f]">{t.about.p1}</p>
            <p className="mt-4 text-pretty leading-relaxed text-[#48505f]">{t.about.p2}</p>
          </div>
        </section>

        <MapDock businessName={businessName} address={address} googleMapsLink={googleMapsLink} labels={t.mapDock} />

        <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
          <SectionTitle eyebrow={t.faq.eyebrow} title={t.faq.title} />
          <div className="space-y-4">
            {t.faq.items.map((faq) => (
              <details key={faq.q} className="group rounded-2xl border border-[#e6e3d9] bg-white p-5 shadow-sm">
                <summary className="cursor-pointer list-none text-lg font-semibold text-[#0e2448]">{faq.q}</summary>
                <p className="mt-3 text-sm leading-relaxed text-[#565e6d]">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-4 pt-16 pb-8 md:px-6">
          <SectionTitle eyebrow={t.contact.eyebrow} title={t.contact.title} />
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#e6e1d5] bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-[#0e2448]">{businessName}</h3>
              <dl className="mt-4 space-y-4 text-sm text-[#525b6a]">
                <div>
                  <dt className="font-semibold text-[#1d3358]">{t.contact.addressLabel}</dt>
                  <dd>{address}, Indonesia</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1d3358]">{t.contact.phoneLabel}</dt>
                  <dd>
                    <a className="hover:text-[#0e2448]" href={`tel:${phone.replace(/\s/g, "")}`}>
                      {phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1d3358]">{t.contact.emailLabel}</dt>
                  <dd>
                    <a className="hover:text-[#0e2448]" href={`mailto:${email}`}>
                      {email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1d3358]">{t.contact.personLabel}</dt>
                  <dd>{t.contact.personValue}</dd>
                </div>
              </dl>
            </div>

            <form className="rounded-3xl border border-[#e6e1d5] bg-white p-6 shadow-sm" aria-label={t.contact.formAria}>
              <div className="grid gap-4">
                <label className="text-sm font-medium text-[#33445f]" htmlFor="name">
                  {t.contact.name}
                </label>
                <input id="name" name="name" type="text" className="rounded-xl border border-[#d9d9d3] px-4 py-3 text-sm outline-none transition focus:border-[#a27c2d]" placeholder={t.contact.namePlaceholder} />

                <label className="text-sm font-medium text-[#33445f]" htmlFor="company">
                  {t.contact.company}
                </label>
                <input id="company" name="company" type="text" className="rounded-xl border border-[#d9d9d3] px-4 py-3 text-sm outline-none transition focus:border-[#a27c2d]" placeholder={t.contact.companyPlaceholder} />

                <label className="text-sm font-medium text-[#33445f]" htmlFor="email">
                  {t.contact.emailLabel}
                </label>
                <input id="email" name="email" type="email" className="rounded-xl border border-[#d9d9d3] px-4 py-3 text-sm outline-none transition focus:border-[#a27c2d]" placeholder={t.contact.emailPlaceholder} />

                <label className="text-sm font-medium text-[#33445f]" htmlFor="message">
                  {t.contact.message}
                </label>
                <textarea id="message" name="message" rows={4} className="rounded-xl border border-[#d9d9d3] px-4 py-3 text-sm outline-none transition focus:border-[#a27c2d]" placeholder={t.contact.messagePlaceholder} />
              </div>
              <button type="submit" className="mt-5 rounded-full bg-[#0e2448] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0e2448]/20 transition hover:-translate-y-0.5">
                {t.contact.submit}
              </button>
            </form>
          </div>
        </section>
      </main>
    </>
  );
}
