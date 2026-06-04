<template>
  <form @submit.prevent="handleSubmit" class="space-y-4 sm:space-y-6">
    <!-- Honeypot Field (hidden from users, visible to bots) -->
    <div class="hidden" aria-hidden="true">
      <label for="website">Website</label>
      <input
        type="text"
        id="website"
        name="website"
        v-model="honeypot"
        tabindex="-1"
        autocomplete="off"
      />
    </div>

    <!-- Vehicle Information Section -->
    <div class="bg-sand-100 border border-sand-200 rounded-3xl p-4 sm:p-6">
      <h3 class="text-base sm:text-lg font-bold mb-3 sm:mb-4 flex items-center text-ink">
        <span class="w-8 h-8 rounded-xl bg-brand-100 flex items-center justify-center mr-2.5">
          <Icon name="mdi:scooter" class="w-4 h-4 sm:w-5 sm:h-5 text-brand-600" />
        </span>
        Fahrzeuginformationen
      </h3>

      <div class="grid sm:grid-cols-2 gap-3 sm:gap-4">
        <!-- Brand/Model -->
        <div>
          <label for="marke" class="label">
            Marke / Modell <span class="text-sun-600">*</span>
          </label>
          <input
            type="text"
            id="marke"
            v-model="form.marke"
            :class="['input-field', { 'input-error': v$.marke.$error }]"
            placeholder="z.B. Piaggio Vespa"
            @blur="v$.marke.$touch()"
          />
          <p v-if="v$.marke.$error" class="error-message">
            Bitte geben Sie Marke und Modell an.
          </p>
        </div>

        <!-- First Registration Year -->
        <div>
          <label for="erstzulassung" class="label">
            Erstzulassung (Jahr) <span class="text-sun-600">*</span>
          </label>
          <select
            id="erstzulassung"
            v-model="form.erstzulassung"
            :class="['input-field', { 'input-error': v$.erstzulassung.$error }]"
            @blur="v$.erstzulassung.$touch()"
          >
            <option value="">Bitte wählen</option>
            <option v-for="year in years" :key="year" :value="year">
              {{ year }}
            </option>
          </select>
          <p v-if="v$.erstzulassung.$error" class="error-message">
            Bitte wählen Sie das Jahr der Erstzulassung.
          </p>
        </div>

        <!-- Vehicle Condition -->
        <div class="sm:col-span-2">
          <label for="zustand" class="label">
            Zustand des Fahrzeuges <span class="text-sun-600">*</span>
          </label>
          <select
            id="zustand"
            v-model="form.zustand"
            :class="['input-field', { 'input-error': v$.zustand.$error }]"
            @blur="v$.zustand.$touch()"
          >
            <option value="">Bitte wählen</option>
            <option value="unfall">Unfallschaden</option>
            <option value="motorschaden">Motorschaden</option>
            <option value="nicht_fahrbereit">Nicht fahrbereit</option>
            <option value="schrottreif">Schrottreif</option>
            <option value="sonstiges">Sonstiges</option>
          </select>
          <p v-if="v$.zustand.$error" class="error-message">
            Bitte wählen Sie den Zustand des Fahrzeuges.
          </p>
        </div>
      </div>
    </div>

    <!-- Location Section -->
    <div class="bg-sand-100 border border-sand-200 rounded-3xl p-4 sm:p-6">
      <h3 class="text-base sm:text-lg font-bold mb-3 sm:mb-4 flex items-center text-ink">
        <span class="w-8 h-8 rounded-xl bg-brand-100 flex items-center justify-center mr-2.5">
          <Icon name="mdi:map-marker" class="w-4 h-4 sm:w-5 sm:h-5 text-brand-600" />
        </span>
        Abholadresse
      </h3>

      <div class="grid sm:grid-cols-2 gap-3 sm:gap-4">
        <!-- Street Address -->
        <div class="sm:col-span-2">
          <label for="adresse" class="label">
            Adresse (Straße, Hausnummer) <span class="text-sun-600">*</span>
          </label>
          <input
            type="text"
            id="adresse"
            v-model="form.adresse"
            :class="['input-field', { 'input-error': v$.adresse.$error }]"
            placeholder="z.B. Musterstraße 123"
            @blur="v$.adresse.$touch()"
          />
          <p v-if="v$.adresse.$error" class="error-message">
            Bitte geben Sie die Adresse an.
          </p>
        </div>

        <!-- Postal Code -->
        <div>
          <label for="plz" class="label">
            PLZ <span class="text-sun-600">*</span>
          </label>
          <input
            type="text"
            id="plz"
            v-model="form.plz"
            :class="['input-field', { 'input-error': v$.plz.$error }]"
            placeholder="z.B. 70374"
            maxlength="5"
            @blur="v$.plz.$touch()"
          />
          <p v-if="v$.plz.$error" class="error-message">
            Bitte geben Sie eine gültige PLZ (5 Ziffern) an.
          </p>
        </div>

        <!-- City -->
        <div>
          <label for="ort" class="label">
            Ort <span class="text-sun-600">*</span>
          </label>
          <input
            type="text"
            id="ort"
            v-model="form.ort"
            :class="['input-field', { 'input-error': v$.ort.$error }]"
            placeholder="z.B. Stuttgart"
            @blur="v$.ort.$touch()"
          />
          <p v-if="v$.ort.$error" class="error-message">
            Bitte geben Sie den Ort an.
          </p>
        </div>
      </div>
    </div>

    <!-- Contact Information Section -->
    <div class="bg-sand-100 border border-sand-200 rounded-3xl p-4 sm:p-6">
      <h3 class="text-base sm:text-lg font-bold mb-3 sm:mb-4 flex items-center text-ink">
        <span class="w-8 h-8 rounded-xl bg-brand-100 flex items-center justify-center mr-2.5">
          <Icon name="mdi:account" class="w-4 h-4 sm:w-5 sm:h-5 text-brand-600" />
        </span>
        Kontaktdaten
      </h3>

      <div class="grid sm:grid-cols-2 gap-3 sm:gap-4">
        <!-- Name -->
        <div class="sm:col-span-2">
          <label for="name" class="label">
            Name <span class="text-sun-600">*</span>
          </label>
          <input
            type="text"
            id="name"
            v-model="form.name"
            :class="['input-field', { 'input-error': v$.name.$error }]"
            placeholder="Ihr vollständiger Name"
            @blur="v$.name.$touch()"
          />
          <p v-if="v$.name.$error" class="error-message">
            Bitte geben Sie Ihren Namen an.
          </p>
        </div>

        <!-- Email -->
        <div>
          <label for="email" class="label">
            E-Mail <span class="text-sun-600">*</span>
          </label>
          <input
            type="email"
            id="email"
            v-model="form.email"
            :class="['input-field', { 'input-error': v$.email.$error }]"
            placeholder="ihre@email.de"
            @blur="v$.email.$touch()"
          />
          <p v-if="v$.email.$error" class="error-message">
            Bitte geben Sie eine gültige E-Mail-Adresse an.
          </p>
        </div>

        <!-- Phone -->
        <div>
          <label for="telefon" class="label">
            Telefon <span class="text-sun-600">*</span>
          </label>
          <input
            type="tel"
            id="telefon"
            v-model="form.telefon"
            :class="['input-field', { 'input-error': v$.telefon.$error }]"
            placeholder="z.B. 0123 456789"
            @blur="v$.telefon.$touch()"
          />
          <p v-if="v$.telefon.$error" class="error-message">
            Bitte geben Sie Ihre Telefonnummer an.
          </p>
        </div>

        <!-- Additional Notes -->
        <div class="sm:col-span-2">
          <label for="nachricht" class="label">
            Zusätzliche Informationen (optional)
          </label>
          <textarea
            id="nachricht"
            v-model="form.nachricht"
            class="input-field"
            rows="3"
            placeholder="Weitere Informationen zum Fahrzeug oder zur Abholung..."
          ></textarea>
        </div>
      </div>
    </div>

    <!-- Privacy Consent -->
    <div class="flex items-start space-x-2 sm:space-x-3">
      <input
        type="checkbox"
        id="datenschutz"
        v-model="form.datenschutz"
        :class="['mt-0.5 sm:mt-1 w-4 h-4 sm:w-5 sm:h-5 text-brand-600 bg-white border-sand-300 rounded focus:ring-brand-500 flex-shrink-0', { 'border-red-500': v$.datenschutz.$error }]"
        @change="v$.datenschutz.$touch()"
      />
      <label for="datenschutz" class="text-xs sm:text-sm text-ink-soft">
        Ich habe die
        <NuxtLink to="/datenschutz" class="text-brand-700 font-semibold hover:underline" target="_blank">
          Datenschutzerklärung
        </NuxtLink>
        gelesen und stimme der Verarbeitung meiner Daten zu. <span class="text-sun-600">*</span>
      </label>
    </div>
    <p v-if="v$.datenschutz.$error" class="error-message -mt-2 sm:-mt-4">
      Bitte stimmen Sie der Datenschutzerklärung zu.
    </p>

    <!-- Submit Button -->
    <div>
      <button
        type="submit"
        :disabled="isSubmitting"
        class="btn-sun w-full btn-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Icon
          v-if="isSubmitting"
          name="mdi:loading"
          class="w-4 h-4 sm:w-5 sm:h-5 mr-2 animate-spin"
        />
        <Icon
          v-else
          name="mdi:send"
          class="w-4 h-4 sm:w-5 sm:h-5 mr-2"
        />
        {{ isSubmitting ? 'Wird gesendet...' : 'Anfrage absenden' }}
      </button>
    </div>

    <!-- Success Message -->
    <Transition
      enter-active-class="transition-all duration-300"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
    >
      <div
        v-if="submitSuccess"
        class="bg-brand-50 border-2 border-brand-200 rounded-3xl p-4 sm:p-6 text-center"
      >
        <Icon name="mdi:check-circle" class="w-10 h-10 sm:w-12 sm:h-12 text-brand-600 mx-auto mb-2 sm:mb-3" />
        <h4 class="text-base sm:text-lg font-bold text-ink mb-1 sm:mb-2">
          Vielen Dank für Ihre Anfrage!
        </h4>
        <p class="text-ink-soft text-sm sm:text-base">
          Wir melden uns in Kürze bei Ihnen, um einen Abholtermin zu vereinbaren.
        </p>
      </div>
    </Transition>

    <!-- Error Message -->
    <Transition
      enter-active-class="transition-all duration-300"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
    >
      <div
        v-if="submitError"
        class="bg-red-50 border-2 border-red-200 rounded-3xl p-4 sm:p-6 text-center"
      >
        <Icon name="mdi:alert-circle" class="w-10 h-10 sm:w-12 sm:h-12 text-red-500 mx-auto mb-2 sm:mb-3" />
        <h4 class="text-base sm:text-lg font-bold text-ink mb-1 sm:mb-2">
          Ein Fehler ist aufgetreten
        </h4>
        <p class="text-red-600 text-sm sm:text-base">
          {{ submitError }}
        </p>
      </div>
    </Transition>
  </form>
</template>

<script setup lang="ts">
import { useVuelidate } from '@vuelidate/core'
import { required, email, minLength, helpers } from '@vuelidate/validators'

// Form timestamp for time-based protection
const formLoadTime = ref(Date.now())

// Honeypot field
const honeypot = ref('')

// Form data
const form = reactive({
  marke: '',
  erstzulassung: '',
  zustand: '',
  adresse: '',
  plz: '',
  ort: '',
  name: '',
  email: '',
  telefon: '',
  nachricht: '',
  datenschutz: false,
})

// German postal code validation (5 digits)
const germanPostalCode = helpers.regex(/^\d{5}$/)

// Validation rules
const rules = {
  marke: { required },
  erstzulassung: { required },
  zustand: { required },
  adresse: { required },
  plz: {
    required,
    germanPostalCode: helpers.withMessage('PLZ muss aus 5 Ziffern bestehen', germanPostalCode),
  },
  ort: { required },
  name: { required, minLength: minLength(2) },
  email: { required, email },
  telefon: { required },
  datenschutz: {
    required,
    checked: (value: boolean) => value === true,
  },
}

const v$ = useVuelidate(rules, form)

// Generate years for dropdown (last 40 years) as strings to match v-model type
const currentYear = new Date().getFullYear()
const years = Array.from({ length: 40 }, (_, i) => String(currentYear - i))

// Form state
const isSubmitting = ref(false)
const submitSuccess = ref(false)
const submitError = ref('')

// Handle form submission
const handleSubmit = async () => {
  submitSuccess.value = false
  submitError.value = ''

  // Validate form
  const isValid = await v$.value.$validate()
  if (!isValid) {
    return
  }

  // Check honeypot (if filled, it's a bot)
  if (honeypot.value) {
    // Silently "succeed" to fool the bot
    submitSuccess.value = true
    return
  }

  // Check time-based protection (form filled too fast = bot)
  const timeElapsed = Date.now() - formLoadTime.value
  if (timeElapsed < 3000) {
    submitError.value = 'Bitte nehmen Sie sich einen Moment Zeit, um das Formular auszufüllen.'
    return
  }

  isSubmitting.value = true

  try {
    const response = await $fetch('/api/contact', {
      method: 'POST',
      body: {
        ...form,
        _timestamp: formLoadTime.value,
      },
    })

    if (response.success) {
      submitSuccess.value = true
      // Reset form
      Object.keys(form).forEach((key) => {
        if (key === 'datenschutz') {
          (form as any)[key] = false
        } else {
          (form as any)[key] = ''
        }
      })
      v$.value.$reset()
    }
  } catch (error: any) {
    submitError.value = error.data?.message || 'Es ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut oder kontaktieren Sie uns telefonisch.'
  } finally {
    isSubmitting.value = false
  }
}
</script>
