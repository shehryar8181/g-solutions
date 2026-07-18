<template>
    <section
        class="wrapper bg-zinc-900 relative min-h-screen w-full text-white flex flex-col justify-center"
    >
        <img class="grad" src="../../assets/svgs/HeroGrad.svg" alt="" />
        <img
            src="../../assets/svgs/HeroLanding.svg"
            class="absolute top-0 right-0 z-0"
            alt=""
        />

        <article
            class="flex flex-col md:flex-row md:items-start justify-between h-full w-full pt-30 pb-10 gap-5 relative z-10"
        >
            <div
                class="md:w-2/3 lg:w-1/2 flex flex-col items-center md:items-start text-center md:text-start"
            >
                <span
                    class="text-[var(--primary-color)] font-bold mb-3"
                >
                    // Empowering businesses
                </span>
                <h1 class="mb-4 capitalize">
                    The <strong>freedom</strong> to <br />
                    <strong>focus</strong> on <strong>improving</strong>
                    <br />
                    your <strong>technology</strong>
                </h1>

                <p>
                    Lorem ipsum dolor sit amet consectetur. Sagittis purus
                    dictum arcu interdum vel viverra vulputate odio. At nisl
                    ornare convallis proin est at lectus convallis. Diam
                    ultrices ut et nec diam. Sed duis ut justo fringilla
                    nunc ullamcorper.
                </p>

                <div class="my-9">
                    <CommonButton text="Book an Appointment" to="/" />
                </div>
            </div>

            <div class="flex xs:flex-row flex-col gap-4 justify-center">
                <div
                    class="border border-zinc-600 rounded-xl p-5 bg-[#ffffff0d] backdrop-blur-xl"
                >
                    <img
                        src="../../assets/svgs/HomeHeroPattern.svg"
                        alt=""
                    />
                    <h4 class="text-3xl md:text-4xl font-bold">32+</h4>
                    <span class="text-[13px] md:text-[14px]"
                        >Professional Team</span
                    >
                </div>

                <div
                    class="flex md:hidden lg:flex xs:flex-col flex-row justify-between gap-4"
                >
                    <div
                        class="flex flex-col justify-between border border-zinc-600 rounded-xl p-5 bg-[#ffffff0d] backdrop-blur-xl"
                    >
                        <h4 class="text-3xl md:text-4xl font-bold">
                            120K+
                        </h4>
                        <span class="text-[13px] md:text-[14px]"
                            >Customer Reviews</span
                        >
                        <img
                            src="../../assets/svgs/avatars.svg"
                            class="mt-4"
                            alt=""
                        />
                    </div>

                    <div
                        class="flex flex-col justify-between border border-zinc-600 rounded-xl p-5 bg-[#ffffff0d] backdrop-blur-xl"
                    >
                        <img
                            src="../../assets/svgs/HomeHeroGraph.svg"
                            class="mb-4"
                            alt=""
                        />
                        <h4 class="text-3xl md:text-4xl font-bold">95%</h4>
                        <span class="text-[13px] md:text-[14px]"
                            >Project Success</span
                        >
                    </div>
                </div>
            </div>
        </article>
    </section>

    <section class="bg-zinc-900 text-white py-8">
        <article class="text-center">
            <div class="overflow-hidden">
                <h5
                    class="text-2xl font-light"
                >
                    Our Trusted Partners
                </h5>
            </div>
            <div class="overflow-hidden mt-5">
                <div class="slide flex items-center space-x-20">
                    <div
                        v-for="(partner, index) in partnersLoop"
                        :key="index"
                        class="flex-shrink-0"
                    >
                        <img
                            class="opacity-50 h-8"
                            :src="partner.src"
                            alt="Partner Logo"
                        />
                    </div>
                </div>
            </div>
        </article>
    </section>
</template>

<script setup>
    import { ref, computed } from "vue";
    import img from "../../assets/svgs/TempLogo.svg";
    import CommonButton from "@/components/CommonButton.vue";

    const partners = Array(12).fill({ src: img });
    const partnersLoop = computed(() => [...partners, ...partners]);
</script>

<style scoped>
    .slide {
        display: flex;
        white-space: nowrap;
        animation: slide 35s linear infinite;
        width: max-content;
    }

    @keyframes slide {
        from {
            transform: translateX(0);
        }
        to {
            transform: translateX(-50%);
        }
    }
</style>