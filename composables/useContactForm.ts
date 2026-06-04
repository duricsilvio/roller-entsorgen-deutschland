export interface ContactFormData {
  marke: string
  erstzulassung: string
  zustand: string
  adresse: string
  plz: string
  ort: string
  name: string
  email: string
  telefon: string
  nachricht: string
  datenschutz: boolean
}

export interface ContactFormState {
  isSubmitting: boolean
  submitSuccess: boolean
  submitError: string
}

export function useContactForm() {
  const formData = reactive<ContactFormData>({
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

  const state = reactive<ContactFormState>({
    isSubmitting: false,
    submitSuccess: false,
    submitError: '',
  })

  const formLoadTime = ref(Date.now())

  const resetForm = () => {
    Object.keys(formData).forEach((key) => {
      if (key === 'datenschutz') {
        (formData as any)[key] = false
      } else {
        (formData as any)[key] = ''
      }
    })
    state.submitSuccess = false
    state.submitError = ''
    formLoadTime.value = Date.now()
  }

  const submitForm = async (honeypot: string = '') => {
    state.submitSuccess = false
    state.submitError = ''

    // Check honeypot
    if (honeypot) {
      state.submitSuccess = true
      return true
    }

    // Check time-based protection
    const timeElapsed = Date.now() - formLoadTime.value
    if (timeElapsed < 3000) {
      state.submitError = 'Bitte nehmen Sie sich einen Moment Zeit, um das Formular auszufüllen.'
      return false
    }

    state.isSubmitting = true

    try {
      const response = await $fetch('/api/contact', {
        method: 'POST',
        body: {
          ...formData,
          _timestamp: formLoadTime.value,
        },
      })

      if ((response as any).success) {
        state.submitSuccess = true
        resetForm()
        return true
      }
      return false
    } catch (error: any) {
      state.submitError = error.data?.message || 'Es ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut oder kontaktieren Sie uns telefonisch.'
      return false
    } finally {
      state.isSubmitting = false
    }
  }

  return {
    formData,
    state,
    formLoadTime,
    resetForm,
    submitForm,
  }
}
