<template>
    <section
        class="wrapper bg-zinc-900 relative h-fit w-full text-white flex flex-col justify-center"
    >
        <img class="grad" src="../assets/svgs/HeroGrad.svg" alt="" />
        <img
            src="../assets/svgs/HeroLanding.svg"
            class="absolute top-0 right-0 z-0"
            alt=""
        />

        <article
            class="flex items-center justify-center text-center py-60 gap-5 relative z-10"
        >
            <div>
                <span class="text-[var(--primary-color)] font-bold mb-3">
                    {{ subHeading }}
                </span>
                <h1 class="mb-4 capitalize mt-3">
                    {{ heading }}
                    <strong>{{ bold }}</strong>
                </h1>
            </div>
        </article>
    </section>
</template>

<script setup>
    const props = defineProps({
        subHeading: { type: String, required: true },
        heading: { type: String, required: true },
        bold: { type: String, required: true },
    });
</script>

<style scoped>
</style>