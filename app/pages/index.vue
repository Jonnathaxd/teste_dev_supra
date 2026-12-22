<script setup lang="ts">
import { qrConfigSchema, type QrConfig } from "#shared/utils/qr";
const { items, add, clear, remove } = useQrHistory()
const form = reactive<QrConfig>({
  content: "",
  size: 300,
  foreground: "#000000",
  format: "png",
});

const qrUrl = ref("");
const errorMessage = ref("");
const isLoading = ref(false);

// gerador de qr...
async function generateQr() {
  // crio o esquema para validação...
  const result = qrConfigSchema.safeParse({
    ...form,
    size: Number(form.size),
  });

  if (!result.success) {
    errorMessage.value = result.error.issues[0]?.message ?? "Dados inválidos.";
    return;
  }
  // crio a url a instancia que será amndada no back...
  const params = new URLSearchParams({
    content: result.data.content,
    size: String(result.data.size),
    foreground: result.data.foreground,
    format: result.data.format,
  });
  // inicio o loading e reseto mensagens de erros anteriroes...
  isLoading.value = true;
  errorMessage.value = "";

  try {
    // faço a comunicação com nosso back que já está preparado para isso...
    console.log(params)
    const response = await fetch(`/api/qr?${params.toString()}`);

    if (!response.ok) {
      throw new Error("Não foi possível gerar o QR Code.");
    }
    const blob = await response.blob()
    if (qrUrl.value) {
      URL.revokeObjectURL(qrUrl.value)
    }

    // como o estado tá sendo stirng eu crio a url pelo blob...
    qrUrl.value = URL.createObjectURL(blob);
    add(result.data)
  } catch (error) {
    errorMessage.value =
      error instanceof Error
        ? error.message
        : "Não foi possível gerar o QR Code.";
  } finally {
    isLoading.value = false;
  }
}

function loadConfigFromHistory(item: QrHistoryItem) {
  form.content = item.content
  form.size = item.size
  form.foreground = item.foreground
  form.format = item.format
}

</script>

<template>
  <main class="min-h-screen bg-[#F4F7F5] text-[#18211D]">
    <header class="border-b border-[#DDE5DF] bg-white">
      <div class="mx-auto flex max-w-6xl items-center px-4 py-4">
        <h1 class="text-lg font-semibold">QR Code Studio</h1>
      </div>
    </header>

    <div class="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[minmax(0,1fr)_360px]">

      <!-- Esse  @generate="generateQr" é a forma do vue de passar a fun de ação para seus widgets...-->
      <QrGeneratorForm :form="form" :is-loading="isLoading" :error-message="errorMessage" @generate="generateQr" />

      <div class="space-y-6">
        <QrPreview :qr-url="qrUrl" :content="form.content" :format="form.format" :is-loading="isLoading" />

        <QrHistory :items="items" @remove="remove" @clear="clear"   @load-config="loadConfigFromHistory"
 />
      </div>
    </div>
  </main>
</template>