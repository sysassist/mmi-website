import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Link } from "@/i18n/navigation";

export default function LocaleNotFound() {
  const t = useTranslations("notFound");

  return (
    <main className="flex-1">
      <Section surface="white">
        <Container className="py-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] rtl:text-sm rtl:tracking-normal text-gold-dark">
            {t("eyebrow")}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-navy rtl:leading-[1.35] sm:text-5xl">
            {t("title")}
          </h1>
          <div aria-hidden="true" className="mx-auto mt-4 h-0.5 w-14 bg-gold" />
          <p className="mx-auto mt-5 max-w-md text-base text-ink/75">
            {t("description")}
          </p>
          <div className="mt-8">
            <Button asChild variant="primary" size="lg">
              <Link href="/">{t("backHome")}</Link>
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
