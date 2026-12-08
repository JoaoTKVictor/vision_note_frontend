import { defineStore } from "pinia";
import { reactive } from "vue";

export const useSyncStore = defineStore("sync", () => {
    type SyncStatus = 'synced' | 'syncing' | 'error' | 'offline';

    const state = reactive({
        isSync: 'synced' as SyncStatus,
        lastSync: null as Date | null
    });

    return {
        state
    }
})