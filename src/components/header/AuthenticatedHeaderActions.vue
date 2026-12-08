<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

// ========================================
// TYPES
// ========================================

type SyncStatus = 'synced' | 'syncing' | 'error' | 'offline'

type MenuAction = 'account' | 'settings' | 'preferences' | 'logout'

interface UserProfile {
  name: string | null,
  email: string | null,
  avatarUrl?: string | null,
}

interface Props {
  user: UserProfile
  syncStatus?: SyncStatus
}

// ========================================
// PROPS & EMITS
// ========================================

const props = withDefaults(defineProps<Props>(), {
  syncStatus: 'synced',
})

const emit = defineEmits<{
  action: [action: MenuAction],
  logout: []
}>()

// ========================================
// REFS
// ========================================

const containerRef = ref<HTMLElement | null>(null)
const menuButtonRef = ref<HTMLButtonElement | null>(null)

const isMenuOpen = ref(false)

// ========================================
// USER AVATAR
// ========================================

const userInitials = computed(() => {
  const name = props.user.name.trim();

  console.log("Data user: ", props.user);

  if (!name) return '?'

  const parts = name.split(/\s+/)

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase()
  }

  return (
    parts[0][0] + parts[parts.length - 1][0]
  ).toUpperCase()
})

// ========================================
// SYNC STATUS
// ========================================

const syncLabel = computed(() => {
  const labels: Record<SyncStatus, string> = {
    synced: 'Sincronizado',
    syncing: 'Sincronizando...',
    error: 'Erro ao sincronizar',
    offline: 'Offline',
  }

  return labels[props.syncStatus]
})

// ========================================
// MENU CONTROLS
// ========================================

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}

function handleAction(action: MenuAction) {
  closeMenu()
  emit('action', action)
}

// ========================================
// EVENT LISTENERS
// ========================================

function handleOutsideClick(event: PointerEvent) {
  const target = event.target

  if (
    target instanceof Node &&
    containerRef.value &&
    !containerRef.value.contains(target)
  ) {
    closeMenu()
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isMenuOpen.value) {
    closeMenu()
    menuButtonRef.value?.focus()
  }
}

onMounted(() => {
  document.addEventListener('pointerdown', handleOutsideClick)
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', handleOutsideClick)
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div
    ref="containerRef"
    class="authenticated-actions"
  >

    <!-- ==================================
         SYNC STATUS
    =================================== -->

    <div
      class="sync-status"
      :class="`sync-${syncStatus}`"
      role="status"
      aria-live="polite"
    >
      <span class="sync-icon">

        <svg viewBox="0 0 24 24" fill="none">
          <!-- Cloud -->

          <path
            d="M20 16.5A4.5 4.5 0 0 0 18 8h-1.2A7 7 0 1 0 4 15.5"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />

          <!-- Synced -->

          <path
            v-if="syncStatus === 'synced'"
            d="m8 13 3 3 5-6"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />

          <!-- Error -->

          <path
            v-else-if="syncStatus === 'error'"
            d="M12 8v5m0 3h.01"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />

          <!-- Offline -->

          <path
            v-else-if="syncStatus === 'offline'"
            d="m4 4 16 16"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />

          <!-- Syncing -->

          <path
            v-else
            d="M12 11v6m0-9h.01"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>

      </span>

      <span class="sync-label">
        {{ syncLabel }}
      </span>
    </div>

    <!-- Divider -->

    <span class="header-divider"></span>

    <!-- ==================================
         USER MENU
    =================================== -->

    <div class="user-menu-container">

      <button
        ref="menuButtonRef"
        type="button"
        class="user-menu-button"
        :aria-expanded="isMenuOpen"
        aria-controls="user-dropdown"
        aria-label="Abrir menu do usuário"
        @click="toggleMenu"
      >

        <!-- Avatar -->

        <span class="user-avatar">

          <img
            v-if="user.avatarUrl"
            :src="user.avatarUrl"
            :alt="`Foto de perfil de ${user.name}`"
          />

          <span v-else>
            {{ userInitials }}
          </span>

        </span>

        <!-- Arrow -->

        <svg
          class="dropdown-arrow"
          :class="{ rotated: isMenuOpen }"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="m7 10 5 5 5-5"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>

      </button>

      <!-- ==================================
           DROPDOWN
      =================================== -->

      <Transition name="dropdown">

        <div
          v-if="isMenuOpen"
          id="user-dropdown"
          class="user-dropdown"
        >

          <!-- USER INFO -->

          <div class="dropdown-user-info">

            <div class="user-avatar dropdown-avatar">

              <img
                v-if="user.avatarUrl"
                :src="user.avatarUrl"
                :alt="`Foto de perfil de ${user.name}`"
              />

              <span v-else>
                {{ userInitials }}
              </span>

            </div>

            <div class="user-details">
              <strong>{{ user.name }}</strong>
              <span>{{ user.email }}</span>
            </div>

          </div>

          <!-- MENU OPTIONS -->

          <div class="dropdown-options">

            <!-- Account -->

            <button
              type="button"
              class="dropdown-item"
              @click="handleAction('account')"
            >
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                />

                <circle
                  cx="12"
                  cy="7"
                  r="4"
                  stroke="currentColor"
                  stroke-width="1.8"
                />
              </svg>

              <span>Minha conta</span>
            </button>

            <!-- Settings -->

            <button
              type="button"
              class="dropdown-item"
              @click="handleAction('settings')"
            >
              <svg viewBox="0 0 24 24" fill="none">
                <circle
                  cx="12"
                  cy="12"
                  r="3"
                  stroke="currentColor"
                  stroke-width="1.8"
                />

                <path
                  d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.7 1.7-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5v.2h-2.4v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1L8 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H6.7v-2.4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9L8 8.6l1.7-1.7.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5v-.2h2.4v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.7 1.7-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.2V14h-.2a1.7 1.7 0 0 0-1.5 1Z"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linejoin="round"
                />
              </svg>

              <span>Configurações</span>
            </button>

            <!-- Preferences -->

            <button
              type="button"
              class="dropdown-item"
              @click="handleAction('preferences')"
            >
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 7h16M4 17h16M4 12h16"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                />

                <circle
                  cx="8"
                  cy="7"
                  r="2"
                  fill="var(--aside-bg)"
                  stroke="currentColor"
                  stroke-width="1.8"
                />

                <circle
                  cx="15"
                  cy="12"
                  r="2"
                  fill="var(--aside-bg)"
                  stroke="currentColor"
                  stroke-width="1.8"
                />

                <circle
                  cx="11"
                  cy="17"
                  r="2"
                  fill="var(--aside-bg)"
                  stroke="currentColor"
                  stroke-width="1.8"
                />
              </svg>

              <span>Preferências</span>
            </button>

          </div>

          <!-- LOGOUT -->

          <div class="dropdown-footer">

            <button
              type="button"
              class="dropdown-item logout-button"
              @click="handleAction('logout')"
            >
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M10 17l5-5-5-5m5 5H3"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <path
                  d="M13 3h5a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-5"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                />
              </svg>

              <span @click="emit('logout')">Sair</span>
            </button>

          </div>

        </div>

      </Transition>

    </div>
  </div>
</template>

<style scoped>
/* ========================================
   AUTHENTICATED ACTIONS
======================================== */

.authenticated-actions {
  display: flex;
  align-items: center;
  gap: 0;
}

/* ========================================
   DIVIDER
======================================== */

.header-divider {
  flex-shrink: 0;

  width: 1px;
  height: 28px;

  margin: 0 14px;

  background: var(--border);
}

/* ========================================
   SYNC STATUS
======================================== */

.sync-status {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  min-height: 42px;

  padding: 0 16px;

  border: 1px solid var(--border);
  border-radius: 30px;

  background: var(--aside-bg);

  font-size: 14px;
  font-weight: 600;

  white-space: nowrap;

  transition: 0.2s;

  font-family: var(--font-principal);
  color: var(--second-text);
}

.sync-icon {
  display: grid;
  place-items: center;
}

.sync-icon svg {
  width: 21px;
  height: 21px;
}

.sync-synced .sync-icon {
  color: #36b86a;
}

.sync-syncing .sync-icon {
  color: var(--second-color-theme);
  animation: sync-pulse 1.5s ease-in-out infinite;
}

.sync-error .sync-icon,
.sync-error .sync-label {
  color: #dc4545;
}

.sync-offline .sync-icon,
.sync-offline .sync-label {
  color: var(--second-text);
}

@keyframes sync-pulse {
  0%, 100% {
    opacity: 1;
  }

  50% {
    opacity: 0.4;
  }
}

/* ========================================
   USER MENU BUTTON
======================================== */

.user-menu-container {
  position: relative;
}

.user-menu-button {
  display: flex;
  align-items: center;
  gap: 12px;

  min-height: 44px;

  padding: 4px 9px 4px 4px;

  border: 1px solid transparent;
  border-radius: 30px;

  background: var(--second-bg);
  color: var(--text);

  cursor: pointer;

  transition: background 0.2s, border-color 0.2s;
}

.user-menu-button:hover,
.user-menu-button[aria-expanded="true"] {
  border-color: var(--border);
  background: var(--hover);
}

/* ========================================
   AVATAR
======================================== */

.user-avatar {
  flex-shrink: 0;

  width: 42px;
  height: 42px;

  display: grid;
  place-items: center;

  overflow: hidden;

  border-radius: 50%;

  background: var(--pastel-bg);
  color: var(--second-color-theme);

  font-family: var(--font-principal);
  font-size: 17px;
  font-weight: 700;
}

.user-avatar img {
  width: 100%;
  height: 100%;

  object-fit: cover;
}

.dropdown-arrow {
  width: 19px;
  height: 19px;

  color: var(--second-color-theme);

  transition: transform 0.2s;
}

.dropdown-arrow.rotated {
  transform: rotate(180deg);
}

/* ========================================
   DROPDOWN
======================================== */

.user-dropdown {
  position: absolute;
  top: calc(100% + 12px);
  right: 0;
  z-index: 200;

  width: 280px;

  overflow: hidden;

  border: 1px solid var(--border);
  border-radius: 13px;

  background: var(--aside-bg);
  color: var(--text);

  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.35);
}

.user-dropdown::before {
  content: '';

  position: absolute;
  top: -7px;
  right: 23px;

  width: 12px;
  height: 12px;

  transform: rotate(45deg);

  border-top: 1px solid var(--border);
  border-left: 1px solid var(--border);

  background: var(--aside-bg);
}

/* ========================================
   USER INFO
======================================== */

.dropdown-user-info {
  position: relative;
  z-index: 1;

  display: flex;
  align-items: center;
  gap: 14px;

  padding: 18px 16px;

  border-bottom: 1px solid var(--border);
}

.dropdown-avatar {
  width: 52px;
  height: 52px;

  font-size: 18px;
}

.user-details {
  display: flex;
  flex-direction: column;
  gap: 5px;

  min-width: 0;
}

.user-details strong {
  overflow: hidden;

  color: var(--text);

  font-size: 14px;
  font-weight: 700;

  text-overflow: ellipsis;
  white-space: nowrap;
}

.user-details span {
  overflow: hidden;

  color: var(--second-text);

  font-size: 12px;

  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ========================================
   DROPDOWN OPTIONS
======================================== */

.dropdown-options {
  display: flex;
  flex-direction: column;

  padding: 8px;
  
  font-family: var(--font-principal);
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 13px;

  width: 100%;
  min-height: 45px;

  padding: 0 12px;

  border: none;
  border-radius: 7px;

  background: transparent;
  color: var(--text);

  font-family: inherit;
  font-size: 14px;
  font-weight: 500;

  text-align: left;

  cursor: pointer;

  transition: background 0.2s, color 0.2s;
}

.dropdown-item svg {
  flex-shrink: 0;

  width: 21px;
  height: 21px;
}

.dropdown-item:hover {
  background: var(--hover);
  color: var(--second-color-theme);
}

/* ========================================
   DROPDOWN FOOTER
======================================== */

.dropdown-footer {
  padding: 8px;

  border-top: 1px solid var(--border);

  font-family: var(--font-principal);
}

.logout-button {
  color: var(--second-color-theme);
  font-weight: 600;
}

.logout-button:hover {
  background: var(--pastel-bg);
  color: var(--second-color-theme);
}

/* ========================================
   TRANSITIONS
======================================== */

.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-7px);
}

/* ========================================
   ACCESSIBILITY
======================================== */

.authenticated-actions button:focus-visible {
  outline: 2px solid var(--second-color-theme);
  outline-offset: 3px;
}

/* ========================================
   RESPONSIVENESS
======================================== */

@media (max-width: 900px) {
  .header-divider {
    margin: 0 9px;
  }

  .sync-status {
    padding: 0 11px;
    font-size: 12px;
  }
}

@media (max-width: 650px) {
  .sync-label {
    display: none;
  }

  .sync-status {
    width: 42px;
    height: 42px;

    padding: 0;
  }

  .header-divider {
    margin: 0 7px;
  }

  .user-menu-button {
    min-height: 40px;
  }

  .user-avatar {
    width: 36px;
    height: 36px;

    font-size: 14px;
  }
}

@media (max-width: 420px) {
  .header-divider {
    margin: 0 5px;
  }

  .sync-status {
    width: 34px;
    height: 34px;
    min-height: 34px;
  }

  .sync-icon svg {
    width: 18px;
    height: 18px;
  }

  .user-menu-button {
    min-height: 36px;
    padding-right: 5px;
  }

  .user-avatar {
    width: 31px;
    height: 31px;

    font-size: 12px;
  }

  .dropdown-arrow {
    width: 15px;
    height: 15px;
  }

  .user-dropdown {
    width: min(280px, calc(100vw - 20px));
  }
}

/* ========================================
   REDUCED MOTION
======================================== */

@media (prefers-reduced-motion: reduce) {
  .authenticated-actions * {
    animation: none !important;
    transition: none !important;
  }
}
</style>