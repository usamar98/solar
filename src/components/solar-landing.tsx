"use client"

/* eslint-disable @next/next/no-img-element */

import Image from "next/image"
import useEmblaCarousel from "embla-carousel-react"
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowRight,
  BatteryCharging,
  Check,
  ChevronLeft,
  ChevronRight,
  Droplets,
  ExternalLink,
  Gauge,
  Menu,
  MessageCircle,
  PanelTop,
  Phone,
  Send,
  ShieldCheck,
  Sun,
  Wrench,
  Zap,
} from "lucide-react"
import { FormEvent, ReactNode, useCallback, useState } from "react"

import {
  brandGroups,
  faqs,
  installationSteps,
  marketRates,
  navItems,
  packages,
  productCategories,
  sourceLinks,
  type Product,
  type ProductCategory,
  type ProductCategoryId,
} from "@/lib/solar-data"
import { cn } from "@/lib/utils"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"

const categoryIcons: Record<ProductCategoryId, typeof PanelTop> = {
  plates: PanelTop,
  inverters: Zap,
  batteries: BatteryCharging,
  water: Droplets,
}

const featureIcons = [Sun, ShieldCheck, Gauge]

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={false}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  )
}

export function SolarLanding({ quoteSubmitted = false }: { quoteSubmitted?: boolean }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <ProductDesk />
        <MarketSnapshot />
        <Packages />
        <Installation />
        <Brands />
        <QuoteSection quoteSubmitted={quoteSubmitted} />
      </main>
      <SiteFooter />
    </div>
  )
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/92 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3" aria-label="Pak Solar Supply home">
          <span className="grid size-10 place-items-center rounded-lg bg-primary text-primary-foreground">
            <Sun aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-base font-semibold">Pak Solar Supply</span>
            <span className="mt-1 text-xs text-muted-foreground">Solar, batteries, inverters</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href="tel:+923001234567"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-10 px-3")}
          >
            <Phone data-icon="inline-start" aria-hidden="true" />
            Call
          </a>
          <a
            href="https://wa.me/923001234567"
            className={cn(buttonVariants({ size: "lg" }), "h-10 px-3")}
          >
            <MessageCircle data-icon="inline-start" aria-hidden="true" />
            WhatsApp
          </a>
        </div>

        <Sheet>
          <SheetTrigger
            render={
              <Button variant="outline" size="icon-lg" className="md:hidden" aria-label="Open navigation" />
            }
          >
            <Menu aria-hidden="true" />
          </SheetTrigger>
          <SheetContent className="w-[min(88vw,360px)]">
            <SheetHeader>
              <SheetTitle>Pak Solar Supply</SheetTitle>
              <SheetDescription>Products, package rates, installation, and support.</SheetDescription>
            </SheetHeader>
            <div className="flex flex-col gap-2 px-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-foreground transition hover:bg-muted"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-auto flex flex-col gap-2 p-4">
              <a href="https://wa.me/923001234567" className={cn(buttonVariants({ size: "lg" }), "h-11")}>
                <MessageCircle data-icon="inline-start" aria-hidden="true" />
                WhatsApp Quote
              </a>
              <a href="tel:+923001234567" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11")}>
                <Phone data-icon="inline-start" aria-hidden="true" />
                Call Installer
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}

function Hero() {
  const points = [
    "Tier 1 panels with documented warranty",
    "Hybrid, on-grid, and battery backup design",
    "Installation, net metering, and after-sales service",
  ]

  return (
    <section className="relative overflow-hidden border-b border-border bg-[color:var(--solar-soft)]">
      <div className="absolute inset-0 solar-grid opacity-60" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[calc(100svh-4.5rem)] max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:py-14">
        <Reveal className="flex flex-col gap-7">
          <div className="flex flex-col gap-5">
            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] text-balance text-foreground sm:text-5xl lg:text-6xl">
              Solar Systems Built for Pakistan&apos;s Loadshedding Reality
            </h1>
            <p className="max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              Sell and install complete solar systems with clear product education: Longi, Jinko, Trina, Canadian Solar,
              JA Solar panels, Knox, Inverex, CoreTech, Huawei, Sungrow and GoodWe inverters, AGS, Phoenix, Osaka, Exide
              and Daewoo battery options, plus battery-grade acid water support.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#quote" className={cn(buttonVariants({ size: "lg" }), "h-11 px-4")}>
              Get Solar Quote
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </a>
            <a href="#products" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-4")}>
              View Products
            </a>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {points.map((point, index) => {
              const Icon = featureIcons[index]
              return (
                <div key={point} className="flex min-h-24 flex-col justify-between rounded-lg border bg-background/86 p-4 shadow-sm">
                  <Icon className="size-5 text-primary" aria-hidden="true" />
                  <p className="text-sm font-medium leading-5">{point}</p>
                </div>
              )
            })}
          </div>
        </Reveal>

        <Reveal delay={0.12} className="relative">
          <div className="image-shell relative overflow-hidden rounded-lg border border-foreground/10 bg-background shadow-2xl">
            <Image
              src="/images/pak-solar-hero.png"
              alt="Pakistani rooftop solar installation with panels, inverter, battery and battery water"
              width={1536}
              height={864}
              priority
              className="aspect-[16/11] w-full object-cover object-center lg:aspect-[16/13]"
            />
            <div className="absolute bottom-4 left-4 right-4 grid gap-2 rounded-lg border border-white/45 bg-white/88 p-3 text-sm shadow-lg backdrop-blur md:left-auto md:w-72">
              <div className="flex items-center justify-between gap-3">
                <span className="font-semibold">Today&apos;s panel guide</span>
                <span className="text-primary">Rs. 38-43/W</span>
              </div>
              <p className="leading-5 text-muted-foreground">
                Indicative market band for A-grade N-type panels in Pakistan. Final quote depends on city, stock and warranty.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function ProductDesk() {
  return (
    <section id="products" className="scroll-mt-24 bg-background py-16 sm:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <Reveal className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold uppercase text-primary">Product desk</p>
            <h2 className="text-3xl font-semibold leading-[1.12] text-balance sm:text-4xl">
              Explain every product before the customer asks for discount.
            </h2>
          </div>
          <p className="max-w-3xl text-base leading-8 text-muted-foreground lg:justify-self-end">
            This section turns brand names into buying guidance: what each item does, where it fits, and which clients
            should choose it. Prices are intentionally shown as market bands, because Pakistani solar stock moves fast.
          </p>
        </Reveal>

        <Tabs defaultValue="plates" className="gap-6">
          <TabsList className="grid h-auto w-full grid-cols-2 rounded-lg bg-muted p-1 md:inline-flex md:w-fit">
            {productCategories.map((category) => {
              const Icon = categoryIcons[category.id]
              return (
                <TabsTrigger key={category.id} value={category.id} className="h-10 px-3">
                  <Icon data-icon="inline-start" aria-hidden="true" />
                  {category.label}
                </TabsTrigger>
              )
            })}
          </TabsList>

          {productCategories.map((category) => (
            <TabsContent key={category.id} value={category.id}>
              <ProductCategoryPanel category={category} />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}

function ProductCategoryPanel({ category }: { category: ProductCategory }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <Card className="rounded-lg border-border bg-[color:var(--solar-soft)] shadow-none ring-border">
        <CardHeader>
          <CardTitle className="text-xl">{category.label}</CardTitle>
          <CardDescription className="leading-6">{category.summary}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Separator />
          <div className="flex flex-wrap gap-2">
            {category.brands.map((brand) => (
              <span key={brand} className="rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium">
                {brand}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>

      <ProductRail products={category.products} />
    </div>
  )
}

function ProductRail({ products }: { products: Product[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" })
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex items-center justify-end gap-2">
        <Button variant="outline" size="icon-lg" onClick={scrollPrev} aria-label="Previous products">
          <ChevronLeft aria-hidden="true" />
        </Button>
        <Button variant="outline" size="icon-lg" onClick={scrollNext} aria-label="Next products">
          <ChevronRight aria-hidden="true" />
        </Button>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4">
          {products.map((product) => (
            <div key={`${product.brand}-${product.model}`} className="min-w-0 flex-[0_0_88%] sm:flex-[0_0_48%] xl:flex-[0_0_32%]">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="h-full rounded-lg border-border bg-card shadow-sm ring-border transition hover:-translate-y-1 hover:shadow-lg">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <CardTitle className="text-lg">{product.brand}</CardTitle>
            <CardDescription>{product.model}</CardDescription>
          </div>
          <span className="rounded-lg bg-primary/10 px-3 py-2 text-right text-sm font-semibold text-primary">
            {product.price}
          </span>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <ProductPhoto product={product} />
        <p className="text-sm leading-6 text-muted-foreground">{product.description}</p>
        <div className="flex flex-col gap-3 text-sm">
          <div className="flex gap-2">
            <Check className="mt-0.5 size-4 text-primary" aria-hidden="true" />
            <span>{product.specs}</span>
          </div>
          <div className="flex gap-2">
            <Check className="mt-0.5 size-4 text-primary" aria-hidden="true" />
            <span>{product.bestFor}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function ProductPhoto({ product }: { product: Product }) {
  const [failed, setFailed] = useState(false)

  return (
    <div className="flex flex-col gap-2">
      <div className="grid aspect-[4/3] place-items-center overflow-hidden rounded-lg border border-border bg-[color:var(--solar-soft)] p-3">
        {failed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-md bg-background text-center">
            <Sun className="size-8 text-primary" aria-hidden="true" />
            <span className="max-w-32 text-xs font-medium leading-5 text-muted-foreground">
              Product image unavailable
            </span>
          </div>
        ) : (
          <img
            src={product.image.src}
            alt={product.image.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain"
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <a
        href={product.image.source}
        target="_blank"
        rel="noreferrer"
        className="inline-flex w-fit items-center gap-1 text-xs font-medium text-muted-foreground transition hover:text-primary"
      >
        Image source: {product.image.sourceLabel}
        <ExternalLink className="size-3" aria-hidden="true" />
      </a>
    </div>
  )
}

function MarketSnapshot() {
  return (
    <section className="bg-[color:var(--solar-mist)] py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <Reveal className="flex flex-col gap-4">
          <p className="text-sm font-semibold uppercase text-primary">Market snapshot</p>
          <h2 className="text-3xl font-semibold leading-[1.12] text-balance sm:text-4xl">
            Pakistan rates customers can understand before the site survey.
          </h2>
          <p className="leading-8 text-muted-foreground">
            Updated against public Pakistan market references on May 17, 2026. Use this as a sales guide, then confirm
            live stock, grade, warranty, city delivery, structure, protections and installation before collecting advance.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="overflow-hidden rounded-lg border border-border bg-background shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Category</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Rate</TableHead>
                <TableHead>Note</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {marketRates.map((rate) => (
                <TableRow key={`${rate.category}-${rate.item}`}>
                  <TableCell className="font-medium">{rate.category}</TableCell>
                  <TableCell>{rate.item}</TableCell>
                  <TableCell className="font-semibold text-primary">{rate.rate}</TableCell>
                  <TableCell className="text-muted-foreground">{rate.note}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Reveal>
      </div>
    </section>
  )
}

function Packages() {
  return (
    <section id="packages" className="scroll-mt-24 bg-background py-16 sm:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <Reveal className="flex max-w-3xl flex-col gap-4">
          <p className="text-sm font-semibold uppercase text-primary">Packages</p>
          <h2 className="text-3xl font-semibold leading-[1.12] text-balance sm:text-4xl">
            Turn complex BOQs into simple, quote-ready solar packages.
          </h2>
          <p className="leading-8 text-muted-foreground">
            Each package keeps the door open for upgrade planning: batteries now or later, net metering, lithium readiness,
            and proper AC/DC protections.
          </p>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {packages.map((pkg, index) => (
            <Reveal key={pkg.name} delay={index * 0.05}>
              <Card className="h-full rounded-lg border-border bg-card shadow-sm ring-border">
                <CardHeader>
                  <CardTitle>{pkg.name}</CardTitle>
                  <CardDescription>{pkg.subtitle}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-5">
                  <p className="text-2xl font-semibold text-primary">{pkg.price}</p>
                  <div className="flex flex-col gap-2">
                    {pkg.details.map((detail) => (
                      <div key={detail} className="flex gap-2 text-sm">
                        <Check className="mt-0.5 size-4 text-primary" aria-hidden="true" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                  <Separator />
                  <p className="text-sm font-medium">{pkg.savings}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Installation() {
  return (
    <section id="installation" className="scroll-mt-24 bg-[color:var(--solar-ink)] py-16 text-white sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:px-8">
        <Reveal className="flex flex-col gap-5">
          <p className="text-sm font-semibold uppercase text-[color:var(--solar-gold)]">Installation workflow</p>
          <h2 className="text-3xl font-semibold leading-[1.12] text-balance sm:text-4xl">
            A professional install is more than panels on a roof.
          </h2>
          <p className="leading-8 text-white/72">
            The page explains the service process clearly so customers know why wiring, earthing, breakers, structure,
            battery room ventilation, and after-sales checks are part of the quote.
          </p>
          <a href="#quote" className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "h-11 w-fit px-4")}>
            Book Site Survey
            <Wrench data-icon="inline-end" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2">
          {installationSteps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.04}>
              <div className="flex min-h-40 flex-col gap-4 rounded-lg border border-white/14 bg-white/[0.06] p-5">
                <span className="text-sm font-semibold text-[color:var(--solar-gold)]">0{index + 1}</span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="text-sm leading-6 text-white/70">{step.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Brands() {
  return (
    <section id="brands" className="scroll-mt-24 bg-background py-16 sm:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <Reveal className="grid gap-5 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold uppercase text-primary">Brand wall</p>
            <h2 className="text-3xl font-semibold leading-[1.12] text-balance sm:text-4xl">
              Familiar names make the catalog easier to trust.
            </h2>
          </div>
          <p className="leading-8 text-muted-foreground">
            Brand visibility helps Pakistani buyers compare choices quickly, but the quote still explains grade, warranty,
            serial verification, battery care, and inverter compatibility.
          </p>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-3">
          {brandGroups.map((group) => (
            <Card key={group.title} className="rounded-lg border-border shadow-sm ring-border">
              <CardHeader>
                <CardTitle>{group.title}</CardTitle>
                <CardDescription>Available or quote-on-demand brands</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-2">
                {group.brands.map((brand) => (
                  <span key={brand} className="rounded-lg border bg-[color:var(--solar-soft)] px-3 py-3 text-sm font-medium">
                    {brand}
                  </span>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        <Reveal>
          <Accordion defaultValue={["faq-0"]} className="rounded-lg border border-border bg-background px-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}

function QuoteSection({ quoteSubmitted }: { quoteSubmitted: boolean }) {
  const [submitted, setSubmitted] = useState(quoteSubmitted)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="quote" className="scroll-mt-24 bg-[color:var(--solar-soft)] py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <Reveal className="flex flex-col gap-6">
          <p className="text-sm font-semibold uppercase text-primary">Quote desk</p>
          <h2 className="text-3xl font-semibold leading-[1.12] text-balance sm:text-4xl">
            Capture the right details before promising a price.
          </h2>
          <p className="leading-8 text-muted-foreground">
            The form asks for monthly bill, city, backup need, roof type, and preferred product category so the first call
            can become a realistic quote, not a vague price chat.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border bg-background p-4">
              <p className="text-2xl font-semibold">24 hr</p>
              <p className="mt-1 text-sm text-muted-foreground">Quote response target after load sheet</p>
            </div>
            <div className="rounded-lg border bg-background p-4">
              <p className="text-2xl font-semibold">25 yr</p>
              <p className="mt-1 text-sm text-muted-foreground">Panel warranty guidance and serial checks</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form
            action="#quote"
            method="get"
            onSubmit={handleSubmit}
            className="grid gap-4 rounded-lg border border-border bg-background p-4 shadow-sm sm:p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium">
                Name
                <Input name="name" placeholder="Customer name" required />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">
                Phone or WhatsApp
                <Input name="phone" placeholder="+92 300 1234567" required />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium">
                City
                <Input name="city" placeholder="Lahore, Karachi, Islamabad..." />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">
                Monthly bill
                <Input name="bill" placeholder="Rs. 25,000 or 600 units" />
              </label>
            </div>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Interested products
              <Input name="interest" placeholder="5kW hybrid, Longi panels, GoodWe inverter, Osaka batteries..." />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Load and backup requirement
              <Textarea
                name="message"
                placeholder="Fans, lights, fridge, AC, motor, backup hours, roof size, net metering plan..."
                className="min-h-32"
              />
            </label>
            <button
              type="submit"
              className={cn(buttonVariants({ size: "lg" }), "h-11 justify-self-start px-4")}
              onClick={() => setSubmitted(true)}
            >
              <Send data-icon="inline-start" aria-hidden="true" />
              Request Quote
            </button>
            {submitted && (
              <motion.p
                role="status"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg border border-primary/20 bg-primary/10 px-3 py-2 text-sm text-primary"
              >
                Quote details captured in this demo. Connect this form to WhatsApp, email, or a CRM when you are ready.
              </motion.p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Sun aria-hidden="true" />
            </span>
            <span className="font-semibold">Pak Solar Supply</span>
          </div>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground">
            Demo website for Pakistani solar retailers and installers. All prices are indicative market references and
            should be confirmed before quoting a client.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold">Data references</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {sourceLinks.map((source) => (
              <a
                key={source.href}
                href={source.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                {source.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
