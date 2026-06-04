<template>
  <div>
    <!-- Page Header -->
    <section class="relative overflow-hidden bg-hero-mesh"><div class="absolute inset-0 dot-grid opacity-40 pointer-events-none"></div><div class="container-custom relative z-10 text-center py-12 md:py-16">
        <h1 class="mb-4">Impressum</h1>
        <p class="text-base sm:text-lg text-ink-soft">
          Angaben gemäß § 5 TMG
        </p>
      </div>
    </section>

    <!-- Content -->
    <section class="section bg-sand-50">
      <div class="container-custom max-w-4xl">
        <div class="space-y-8">
          <!-- Company Information -->
          <div class="card">
            <h2 class="text-2xl sm:text-3xl mb-4">Angaben gemäß § 5 TMG</h2>
            <p class="text-ink-soft">
              <strong class="text-ink">Roller Entsorgen Deutschland</strong><br>
              Tilsiter Str. 5/1<br>
              70374 Stuttgart-Bad Cannstatt<br>
              Deutschland
            </p>
          </div>

          <!-- Contact -->
          <div class="card">
            <h2 class="text-2xl sm:text-3xl mb-4">Kontakt</h2>
            <p class="text-ink-soft">
              Telefon: <a href="tel:+4915234575602" class="text-brand-700 font-semibold hover:underline">+49 1523 4575602</a><br>
              E-Mail: <a href="mailto:info@roller-entsorgen.de" class="text-brand-700 font-semibold hover:underline">info@roller-entsorgen.de</a>
            </p>
          </div>

          <!-- EU Dispute Resolution -->
          <div class="card">
            <h2 class="text-2xl sm:text-3xl mb-4">EU-Streitschlichtung</h2>
            <p class="text-ink-soft mb-4">
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:
              <a
                href="https://ec.europa.eu/consumers/odr/"
                target="_blank"
                rel="noopener noreferrer"
                class="text-brand-700 font-semibold hover:underline"
              >
                https://ec.europa.eu/consumers/odr/
              </a>
            </p>
            <p class="text-ink-soft">
              Unsere E-Mail-Adresse finden Sie oben im Impressum.
            </p>
          </div>

          <!-- Consumer Dispute Resolution -->
          <div class="card">
            <h2 class="text-2xl sm:text-3xl mb-4">Verbraucherstreitbeilegung/Universalschlichtungsstelle</h2>
            <p class="text-ink-soft">
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </div>

          <!-- Liability for Content -->
          <div class="card">
            <h2 class="text-2xl sm:text-3xl mb-4">Haftung für Inhalte</h2>
            <p class="text-ink-soft mb-4">
              Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten
              nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als
              Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
              Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige
              Tätigkeit hinweisen.
            </p>
            <p class="text-ink-soft">
              Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den
              allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch
              erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei
              Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend
              entfernen.
            </p>
          </div>

          <!-- Liability for Links -->
          <div class="card">
            <h2 class="text-2xl sm:text-3xl mb-4">Haftung für Links</h2>
            <p class="text-ink-soft mb-4">
              Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen
              Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen.
              Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der
              Seiten verantwortlich.
            </p>
            <p class="text-ink-soft">
              Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße
              überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.
              Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete
              Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von
              Rechtsverletzungen werden wir derartige Links umgehend entfernen.
            </p>
          </div>

          <!-- Copyright -->
          <div class="card">
            <h2 class="text-2xl sm:text-3xl mb-4">Urheberrecht</h2>
            <p class="text-ink-soft mb-4">
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen
              dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art
              der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen
              Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
            <p class="text-ink-soft">
              Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch
              gestattet. Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden
              die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche
              gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden,
              bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden
              wir derartige Inhalte umgehend entfernen.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Impressum',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/impressum' }],
})

useSeoMeta({
  title: 'Impressum | Roller Entsorgen Deutschland',
  description: 'Impressum und rechtliche Informationen von Roller Entsorgen Deutschland. Angaben gemäß § 5 TMG.',
  robots: 'noindex, follow',
})
</script>
