<template>
  <div class="box">SCSS is OK ✅</div>
  <n-space vertical size="large">
    <n-card title="Auto-import Components & Hooks Check">
      <n-space>
        <n-button type="primary" @click="toast">Show Toast</n-button>
        <n-button @click="confirm">Dialog</n-button>
        <n-button @click="notify">Notification</n-button>
        <n-button tertiary @click="load">Loading Bar</n-button>
      </n-space>
    </n-card>

    <n-card title="Auto-import Icons Check (unplugin-icons)">
      <n-space align="center">
        <!-- icons from different collections without imports -->
        <n-icon size="24"><i-ion-home-outline /></n-icon>
        <n-icon size="24"><i-mdi-account /></n-icon>
        <n-icon size="24"><i-carbon-settings /></n-icon>
      </n-space>
    </n-card>
  </n-space>
</template>

<script setup lang="ts">
const message = useMessage();
const dialog = useDialog();
const notification = useNotification();
const loadingBar = useLoadingBar();

function toast() {
  message.success("Auto-import useMessage works ✅");
}

function confirm() {
  dialog.success({
    title: "Dialog",
    content: "Auto-import useDialog works ✅",
    positiveText: "OK",
  });
}

function notify() {
  notification.success({
    title: "Done",
    content: "Auto-import useNotification works ✅",
  });
}

function load() {
  loadingBar.start();

  setTimeout(() => loadingBar.finish(), 1000);
}
</script>

<style lang="scss" scoped>
.box {
  padding: 8px 12px;
  border-radius: $radius; // taken from _variables.scss (if additionalData is enabled in Vite)
  background: $primary;
}
</style>
