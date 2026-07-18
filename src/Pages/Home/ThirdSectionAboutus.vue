<template>
    <section
        ref="section"
        class="wrapper flex flex-col lg:flex-row gap-10 items-stretch py-5"
    >
        <!-- Image Container -->
        <div
            ref="imageContainer"
            class="w-full lg:w-1/2 relative overflow-hidden"
        >
            <img
                src="../../assets/svgs/HeroAboutus.svg"
                class="w-full transform will-change-transform"
                alt="About Us Hero"
                ref="heroImage"
            />
            <h4
                ref="experienceBadge"
                class="bg-[var(--secondary-light)] w-fit py-5 px-4 text-[16px] md:text-2xl text-white absolute -top-0 transform will-change-transform"
            >
                Experience the Difference
            </h4>
        </div>

        <!-- Content Container -->
        <div ref="contentContainer" class="transform will-change-transform">
            <!-- Heading Section -->
            <div class="border-b border-[#a3a3a3c5] pb-6 overflow-hidden">
                <span
                    ref="subtitle"
                    class="text-[var(--primary-dark)] font-semibold block transform will-change-transform"
                >
                    // Elevate & Unlock
                </span>
                <h2 v-letter-animate class="mb-4 overflow-hidden">
                    <span class="me-2">We</span> <span class="me-2">can</span>
                    <strong class="me-2 italic"><i>Take</i></strong>
                    <span class="me-2">your</span>
                    <strong class="me-2 italic"><i>Business</i></strong>
                    <span class="me-2">To</span> <span class="me-2">the</span>
                    <span class="me-2">Next</span>
                    <strong class="me-2 italic"><i>Level</i></strong>
                </h2>
                <p ref="description" class="transform will-change-transform">
                    Lorem ipsum dolor sit amet consectetur. Maecenas posuere
                    fusce neque porta tempor donec. Accumsan lacus ultricies
                    viverra orci.
                </p>
            </div>

            <!-- Features -->
            <div ref="feature1" class="transform will-change-transform">
                <div class="flex gap-3 mb-3 pt-8">
                    <img
                        src="../../assets/svgs/Slash.svg"
                        alt=""
                        class="transform will-change-transform"
                        ref="icon1"
                    />
                    <h5
                        ref="featureTitle1"
                        class="transform will-change-transform"
                    >
                        Enhanced Efficiency and Productivity
                    </h5>
                </div>
                <p ref="featureDesc1" class="transform will-change-transform">
                    Lorem ipsum dolor sit amet consectetur. Tortor tincidunt
                    morbi massa vitae aliquam elementum Accumsan nunc maecenas.
                </p>
            </div>

            <div ref="feature2" class="transform will-change-transform">
                <div class="flex gap-3 mb-3 pt-8">
                    <!-- <img
                        src="../../assets/svgs/innovation.svg"
                        alt=""
                        class="transform will-change-transform"
                        ref="icon2"
                    /> -->
                    <h5
                        ref="featureTitle2"
                        class="transform will-change-transform"
                    >
                        Innovation and Competitive Advantage
                    </h5>
                </div>
                <p ref="featureDesc2" class="transform will-change-transform">
                    Lorem ipsum dolor sit amet consectetur. Tortor tincidunt
                    morbi massa vitae aliquam elementum Accumsan nunc maecenas.
                </p>
            </div>

            <!-- Button -->
            <div
                ref="buttonContainer"
                class="mt-5 transform will-change-transform"
            >
                <CommonButton text="More About Us" to="" ref="ctaButton" />
            </div>
        </div>
    </section>
</template>

<script setup>
    import CommonButton from "@/components/CommonButton.vue";
    import { ref } from "vue";

    const section = ref(null);
    const imageContainer = ref(null);
    const heroImage = ref(null);
    const experienceBadge = ref(null);
    const contentContainer = ref(null);
    const subtitle = ref(null);
    const heading = ref(null);
    const description = ref(null);
    const feature1 = ref(null);
    const icon1 = ref(null);
    const featureTitle1 = ref(null);
    const featureDesc1 = ref(null);
    const feature2 = ref(null);
    const icon2 = ref(null);
    const featureTitle2 = ref(null);
    const featureDesc2 = ref(null);
    const buttonContainer = ref(null);
    const ctaButton = ref(null);
</script>

<style scoped>
    .letter {
        display: inline-block;
        position: relative;
        will-change: transform, opacity;
        transform-origin: bottom center;
    }

    .wrapper {
        will-change: transform, opacity;
        overflow: hidden;
    }

    img {
        will-change: transform, opacity;
        transition: transform 0.3s ease;
    }

    img:hover {
        transform: scale(1.02);
    }
</style>