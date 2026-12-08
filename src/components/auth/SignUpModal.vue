<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'

interface SignUpPayload {
  name: string
  email: string
  password: string
}

interface Props {
  modelValue: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  submit: [payload: SignUpPayload]
  github: []
  login: []
}>()

// Form
const form = ref<SignUpPayload>({
  name: '',
  email: '',
  password: '',
})

const showPassword = ref(false)
const submitted = ref(false)
const nameInput = ref<HTMLInputElement | null>(null)

// Validation
const passwordRules = computed(() => ({
  minLength: form.value.password.length >= 8,
  uppercase: /[A-Z]/.test(form.value.password),
  lowercase: /[a-z]/.test(form.value.password),
  number: /\d/.test(form.value.password),
}))

const emailValid = computed(() =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email),
)

const nameValid = computed(() =>
  form.value.name.trim().length >= 2,
)

const passwordValid = computed(() =>
  passwordRules.value.minLength &&
  passwordRules.value.uppercase &&
  passwordRules.value.lowercase,
)

const formValid = computed(() =>
  nameValid.value &&
  emailValid.value &&
  passwordValid.value,
)

// Modal controls
function closeModal() {
  emit('update:modelValue', false)
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && props.modelValue) {
    closeModal()
  }
}

// Submit
function handleSubmit() {
  submitted.value = true

  if (!formValid.value) return

  console.log('Form submitted:', form.value)

  emit('submit', {
    name: form.value.name.trim(),
    email: form.value.email.trim(),
    password: form.value.password,
  })
}

function handleGithub() {
  emit('github')
}

// Reset form when modal closes
watch(
  () => props.modelValue,
  async (isOpen) => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeydown)
      document.body.style.overflow = 'hidden'

      await nextTick()
      nameInput.value?.focus()
    } else {
      document.removeEventListener('keydown', handleKeydown)
      document.body.style.overflow = ''

      submitted.value = false
      showPassword.value = false

      form.value = {
        name: '',
        email: '',
        password: '',
      }
    }
  },
)

onBeforeUnmount(() => {
  document.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="modelValue"
        class="signup-overlay"
        @click.self="closeModal"
      >
        <section
          class="signup-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="signup-title"
        >
          <!-- Close button -->
          <button
            class="close-button"
            type="button"
            aria-label="Fechar modal"
            @click="closeModal"
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M18 6L6 18M6 6l12 12"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
          </button>

          <!-- LEFT PANEL -->
          <aside class="signup-info">
            <div class="info-content">

              <!-- Logo icon -->
              <div class="brand-icon">
                <svg viewBox="0 0 48 48" fill="none">
                  <path
                    d="M14 23V11a3 3 0 0 1 6 0v10-13a3 3 0 0 1 6 0v13-11a3 3 0 0 1 6 0v12-7a3 3 0 0 1 6 0v15c0 9-6 15-15 15h-2c-5 0-9-3-12-7l-4-5a3.5 3.5 0 0 1 5-5l4 4"
                    stroke="currentColor"
                    stroke-width="3"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>

              <h2>
                Crie sua conta<br />
                no <span>VisionNote</span>
              </h2>

              <p class="info-description">
                Tenha suas anotações sincronizadas,
                seguras e acessíveis em qualquer lugar.
              </p>

              <!-- Decorative mountain -->
              <svg
                class="mountain-decoration"
                viewBox="0 0 500 120"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 75 L55 55 L105 82 L160 70 L225 25 L280 58 L340 88 L400 62 L455 85 L500 70"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                />
                <path
                  d="M0 75 L55 55 L105 82 L160 70 L225 25 L280 58 L340 88 L400 62 L455 85 L500 70 V120 H0Z"
                  fill="currentColor"
                  opacity="0.035"
                />
              </svg>

              <!-- Benefits -->
              <div class="benefits">

                <div class="benefit">
                  <div class="benefit-icon">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path
                        d="M20 16.5A4.5 4.5 0 0 0 18 8h-1.2A7 7 0 1 0 4 15.5"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                      />
                      <path
                        d="M8 16l4-4 4 4M12 12v9"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>

                  <div>
                    <h3>Sincronização na nuvem</h3>
                    <p>Acesse suas notas em todos os seus dispositivos</p>
                  </div>
                </div>

                <div class="benefit">
                  <div class="benefit-icon">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linejoin="round"
                      />
                      <path
                        d="m9 12 2 2 4-4"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>

                  <div>
                    <h3>Seus dados, protegidos</h3>
                    <p>Privacidade e segurança por padrão</p>
                  </div>
                </div>

                <div class="benefit">
                  <div class="benefit-icon">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path
                        d="m12 2 9 5-9 5-9-5 9-5Z"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linejoin="round"
                      />
                      <path
                        d="m3 12 9 5 9-5M3 17l9 5 9-5"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>

                  <div>
                    <h3>Recursos em evolução</h3>
                    <p>Novas ferramentas e melhorias constantes</p>
                  </div>
                </div>

              </div>
            </div>
          </aside>

          <!-- RIGHT PANEL -->
          <main class="signup-form-container">

            <header class="form-header">
              <h1 id="signup-title">Criar conta</h1>

              <p>
                É rápido e gratuito.
                Já tem uma conta?

                <button
                  type="button"
                  class="text-button"
                  @click="emit('login')"
                >
                  Log in
                </button>
              </p>
            </header>

            <form @submit.prevent="handleSubmit" novalidate>

              <!-- Name -->
              <div class="form-group">
                <label for="signup-name">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                    />
                  </svg>
                  Nome
                </label>

                <div class="input-wrapper">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
                      stroke="currentColor"
                      stroke-width="1.6"
                      stroke-linecap="round"
                    />
                  </svg>

                  <input
                    id="signup-name"
                    ref="nameInput"
                    v-model="form.name"
                    type="text"
                    placeholder="Seu nome"
                    autocomplete="name"
                    required
                  />
                </div>

                <small
                  v-if="submitted && !nameValid"
                  class="error-message"
                >
                  Informe seu nome (mínimo de 2 caracteres).
                </small>
              </div>

              <!-- Email -->
              <div class="form-group">
                <label for="signup-email">
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect
                      x="3"
                      y="5"
                      width="18"
                      height="14"
                      rx="2"
                      stroke="currentColor"
                      stroke-width="1.8"
                    />
                    <path
                      d="m3 7 9 6 9-6"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                    />
                  </svg>
                  E-mail
                </label>

                <div class="input-wrapper">
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect
                      x="3"
                      y="5"
                      width="18"
                      height="14"
                      rx="2"
                      stroke="currentColor"
                      stroke-width="1.6"
                    />
                    <path
                      d="m3 7 9 6 9-6"
                      stroke="currentColor"
                      stroke-width="1.6"
                      stroke-linecap="round"
                    />
                  </svg>

                  <input
                    id="signup-email"
                    v-model="form.email"
                    type="email"
                    placeholder="seu@email.com"
                    autocomplete="email"
                    required
                  />
                </div>

                <small
                  v-if="submitted && !emailValid"
                  class="error-message"
                >
                  Informe um endereço de e-mail válido.
                </small>
              </div>

              <!-- Password -->
              <div class="form-group">
                <label for="signup-password">
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect
                      x="4"
                      y="10"
                      width="16"
                      height="11"
                      rx="2"
                      stroke="currentColor"
                      stroke-width="1.8"
                    />
                    <path
                      d="M8 10V7a4 4 0 0 1 8 0v3"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                    />
                  </svg>
                  Senha
                </label>

                <div class="input-wrapper">
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect
                      x="4"
                      y="10"
                      width="16"
                      height="11"
                      rx="2"
                      stroke="currentColor"
                      stroke-width="1.6"
                    />
                    <path
                      d="M8 10V7a4 4 0 0 1 8 0v3"
                      stroke="currentColor"
                      stroke-width="1.6"
                      stroke-linecap="round"
                    />
                  </svg>

                  <input
                    id="signup-password"
                    v-model="form.password"
                    :type="showPassword ? 'text' : 'password'"
                    placeholder="Crie uma senha"
                    autocomplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    class="password-toggle"
                    :aria-label="showPassword ? 'Ocultar senha' : 'Mostrar senha'"
                    @click="showPassword = !showPassword"
                  >
                    <svg
                      v-if="!showPassword"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"
                        stroke="currentColor"
                        stroke-width="1.7"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r="3"
                        stroke="currentColor"
                        stroke-width="1.7"
                      />
                    </svg>

                    <svg
                      v-else
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8"
                        stroke="currentColor"
                        stroke-width="1.7"
                        stroke-linecap="round"
                      />
                      <path
                        d="M9.9 5.2A10.5 10.5 0 0 1 12 5c6.4 0 10 7 10 7a16 16 0 0 1-3.2 3.9M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7c1.3 0 2.5-.3 3.5-.8"
                        stroke="currentColor"
                        stroke-width="1.7"
                        stroke-linecap="round"
                      />
                    </svg>
                  </button>
                </div>

                <!-- Password requirements -->
                <div class="password-rules">

                  <div
                    v-for="rule in [
                      { key: 'minLength', label: 'Pelo menos 8 caracteres' },
                      { key: 'uppercase', label: 'Uma letra maiúscula' },
                      { key: 'lowercase', label: 'Uma letra minúscula' },
                      { key: 'number', label: 'Um número (opcional, mas recomendado)' },
                    ]"
                    :key="rule.key"
                    class="password-rule"
                    :class="{
                      valid: passwordRules[rule.key as keyof typeof passwordRules],
                    }"
                  >
                    <span class="rule-indicator">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path
                          d="m5 12 4 4L19 6"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </span>

                    {{ rule.label }}
                  </div>

                </div>

                <small
                  v-if="submitted && !passwordValid"
                  class="error-message"
                >
                  Sua senha não atende aos requisitos obrigatórios.
                </small>
              </div>

              <!-- Submit -->
              <button
                type="button"
                class="submit-button",
                @click="handleSubmit"
              >
                Criar conta
              </button>

              <!-- Divider -->
              <div class="divider">
                <span></span>
                <p>ou</p>
                <span></span>
              </div>

              <!-- Github -->
              <button
                type="button"
                class="github-button"
                @click="handleGithub"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path
                    d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.23-1.65-1.23-1.65-1-.69.08-.68.08-.68 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.92.1-.72.38-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.1-1.43 3.04-1.14 3.04-1.14.61 1.54.23 2.67.11 2.96.72.78 1.15 1.78 1.15 3.01 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.02.76 2.06v3.06c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z"
                  />
                </svg>

                Continuar com GitHub
              </button>

            </form>
          </main>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* ========================================
   OVERLAY
======================================== */

.signup-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 24px;

  background: rgba(0, 0, 0, 0.78);

  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
}

/* ========================================
   MODAL
======================================== */

.signup-modal {
  position: relative;

  display: grid;
  grid-template-columns: 44% 56%;

  width: 100%;
  max-width: 1060px;
  min-height: 680px;

  overflow: hidden;

  background: var(--bg);

  border: 1px solid var(--border);
  border-radius: 19px;

  color: var(--text);
  font-family: var(--font-principal);

  box-shadow: 0 25px 80px rgba(0, 0, 0, 0.65);
}

.close-button {
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 5;

  width: 34px;
  height: 34px;

  display: grid;
  place-items: center;

  border: none;
  border-radius: 7px;

  background: transparent;
  color: var(--text);

  cursor: pointer;
  transition: 0.2s;
}

.close-button svg {
  width: 22px;
  height: 22px;
}

.close-button:hover {
  background: var(--hover);
  color: var(--second-color-theme);
}

/* ========================================
   LEFT PANEL
======================================== */

.signup-info {
  position: relative;

  display: flex;
  align-items: center;

  padding: 44px 48px;

  overflow: hidden;

  background: linear-gradient(
    145deg,
    var(--aside-bg) 0%,
    var(--bg) 65%,
    var(--pastel-bg) 100%
  );

  border-right: 1px solid var(--border);
}

.info-content {
  position: relative;
  z-index: 2;

  width: 100%;
}

.brand-icon {
  width: 82px;
  height: 82px;

  display: grid;
  place-items: center;

  margin-bottom: 22px;

  border-radius: 50%;

  background: var(--pastel-bg);
  color: var(--second-color-theme);
}

.brand-icon svg {
  width: 48px;
  height: 48px;
}

.signup-info h2 {
  margin: 0;

  color: var(--text);

  font-size: 29px;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: -0.5px;
}

.signup-info h2 span {
  color: var(--second-color-theme);
}

.info-description {
  max-width: 360px;

  margin-top: 16px;

  color: var(--second-text);

  font-size: 15px;
  line-height: 1.65;
}

/* ========================================
   MOUNTAIN DECORATION
======================================== */

.mountain-decoration {
  position: absolute;

  top: 250px;
  left: -48px;

  width: calc(100% + 96px);
  height: 120px;

  color: var(--second-color-theme);

  opacity: 0.4;

  pointer-events: none;
}

/* ========================================
   BENEFITS
======================================== */

.benefits {
  display: flex;
  flex-direction: column;
  gap: 27px;

  margin-top: 100px;
}

.benefit {
  display: flex;
  align-items: center;
  gap: 19px;
}

.benefit h3 {
  margin: 0 0 5px;

  color: var(--text);

  font-size: 14px;
  font-weight: 600;
}

.benefit p {
  margin: 0;

  color: var(--second-text);

  font-size: 12px;
  line-height: 1.5;
}

.benefit-icon {
  flex-shrink: 0;

  width: 36px;
  height: 36px;

  display: grid;
  place-items: center;

  color: var(--second-color-theme);
}

.benefit-icon svg {
  width: 29px;
  height: 29px;
}

/* ========================================
   RIGHT PANEL
======================================== */

.signup-form-container {
  display: flex;
  flex-direction: column;
  justify-content: center;

  padding: 45px 55px;

  background: var(--bg);
}

.form-header {
  margin-bottom: 29px;
}

.form-header h1 {
  margin: 0 0 8px;

  color: var(--text);

  font-size: 28px;
  font-weight: 700;
}

.form-header p {
  margin: 0;

  color: var(--second-text);

  font-size: 13px;
}

.text-button {
  padding: 0;

  border: none;
  background: none;

  color: var(--second-color-theme);

  font-family: inherit;
  font-size: inherit;
  font-weight: 600;

  cursor: pointer;
}

.text-button:hover {
  text-decoration: underline;
}

/* ========================================
   FORM
======================================== */

.signup-form-container form {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.form-group label {
  display: flex;
  align-items: center;
  gap: 10px;

  color: var(--text);

  font-size: 14px;
  font-weight: 600;
}

.form-group label svg {
  width: 19px;
  height: 19px;
}

.input-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;

  height: 42px;

  padding: 0 13px;

  border: 1px solid var(--border);
  border-radius: 10px;

  background: var(--aside-bg);

  transition: border-color 0.2s, box-shadow 0.2s;
}

.input-wrapper:focus-within {
  border-color: var(--second-color-theme);

  box-shadow: 0 0 0 2px color-mix(
    in srgb,
    var(--second-color-theme) 15%,
    transparent
  );
}

.input-wrapper > svg {
  flex-shrink: 0;

  width: 17px;
  height: 17px;

  color: var(--second-text);
}

.input-wrapper input {
  width: 100%;
  height: 100%;

  padding: 0;

  border: none;
  outline: none;

  background: transparent;

  color: var(--text);

  font-family: inherit;
  font-size: 13px;
}

.input-wrapper input::placeholder {
  color: var(--second-text);
}

/* ========================================
   PASSWORD TOGGLE
======================================== */

.password-toggle {
  flex-shrink: 0;

  display: grid;
  place-items: center;

  padding: 4px;

  border: none;
  background: transparent;

  color: var(--second-text);

  cursor: pointer;
}

.password-toggle svg {
  width: 19px;
  height: 19px;
}

.password-toggle:hover {
  color: var(--second-color-theme);
}

/* ========================================
   PASSWORD RULES
======================================== */

.password-rules {
  display: flex;
  flex-direction: column;
  gap: 6px;

  padding-left: 37px;
}

.password-rule {
  display: flex;
  align-items: center;
  gap: 8px;

  color: var(--second-text);

  font-size: 11px;

  transition: color 0.2s;
}

.password-rule.valid {
  color: var(--second-color-theme);
}

.password-rule.valid .rule-indicator {
  border-color: var(--second-color-theme);

  background: var(--pastel-bg);
}

.password-rule.valid .rule-indicator svg {
  opacity: 1;
}

.rule-indicator {
  width: 13px;
  height: 13px;

  display: grid;
  place-items: center;

  border: 1px solid var(--border);
  border-radius: 50%;
}

.rule-indicator svg {
  width: 9px;
  height: 9px;

  opacity: 0;
}

.error-message {
  color: var(--second-color-theme);
  font-size: 11px;
}

/* ========================================
   BUTTONS
======================================== */

.submit-button {
  height: 44px;

  margin-top: 2px;

  border: none;
  border-radius: 10px;

  background: var(--second-color-theme);
  color: var(--select-color-btn);

  font-family: inherit;
  font-size: 14px;
  font-weight: 700;

  cursor: pointer;

  transition: background 0.2s, transform 0.2s;
}

.submit-button:hover {
  background: var(--hover-new-note);
  transform: translateY(-1px);
}

.submit-button:active {
  transform: translateY(0);
}

/* ========================================
   DIVIDER
======================================== */

.divider {
  display: flex;
  align-items: center;
  gap: 14px;
}

.divider span {
  flex: 1;

  height: 1px;

  background: var(--border);
}

.divider p {
  margin: 0;

  color: var(--second-text);

  font-size: 11px;
  text-transform: uppercase;
}

/* ========================================
   GITHUB BUTTON
======================================== */

.github-button {
  height: 44px;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  border: 1px solid var(--border);
  border-radius: 10px;

  background: transparent;
  color: var(--text);

  font-family: inherit;
  font-size: 14px;
  font-weight: 600;

  cursor: pointer;

  transition: 0.2s;
}

.github-button svg {
  width: 21px;
  height: 21px;
}

.github-button:hover {
  border-color: var(--second-color-theme);
  background: var(--hover);
}

/* ========================================
   TRANSITIONS
======================================== */

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.25s ease;
}

.modal-enter-active .signup-modal,
.modal-leave-active .signup-modal {
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .signup-modal,
.modal-leave-to .signup-modal {
  opacity: 0;
  transform: translateY(18px) scale(0.98);
}

/* ========================================
   RESPONSIVENESS
======================================== */

@media (max-width: 900px) {
  .signup-modal {
    max-width: 560px;

    grid-template-columns: 1fr;

    min-height: auto;
  }

  .signup-info {
    display: none;
  }

  .signup-form-container {
    padding: 55px 45px;
  }
}

@media (max-width: 520px) {
  .signup-overlay {
    padding: 12px;
    align-items: center;
  }

  .signup-modal {
    max-height: 95dvh;

    overflow-y: auto;

    border-radius: 14px;
  }

  .signup-form-container {
    padding: 48px 24px 30px;
  }

  .form-header h1 {
    font-size: 24px;
  }

  .close-button {
    top: 12px;
    right: 12px;
  }
}

/* ========================================
   REDUCED MOTION
======================================== */

@media (prefers-reduced-motion: reduce) {
  .modal-enter-active,
  .modal-leave-active,
  .modal-enter-active .signup-modal,
  .modal-leave-active .signup-modal {
    transition: none;
  }

  .submit-button,
  .input-wrapper,
  .github-button {
    transition: none;
  }
}
</style>