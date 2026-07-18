<script setup>
    import HeroSection from "@/Pages/Home/HeroSection.vue";
    import HeroCounters from "@/Pages/Home/HeroCounters.vue";
    import ThirdSectionAboutus from "@/Pages/Home/ThirdSectionAboutus.vue";
    import ForthSectionServices from "@/Pages/Home/ForthSectionServices.vue";
    import FifthSectionPortfolio from "@/Pages/Home/FifthSectionPortfolio.vue";
    import SixthSectionStrategy from "@/Pages/Home/SixthSectionStrategy.vue";
    import SeventhSectionChoose from "@/Pages/Home/SeventhSectionChoose.vue";
    import PricingSection from "@/Pages/Home/PricingSection.vue";
    import TestimonialSection from "../components/TestimonialSection.vue";
    import LatestPost from "@/Pages/Home/LatestPost.vue";
</script>

<template>
    <main>
        <HeroSection />
        <HeroCounters />
        <ThirdSectionAboutus />
        <ForthSectionServices />
        <FifthSectionPortfolio />
        <SixthSectionStrategy />
        <SeventhSectionChoose />
        <PricingSection />
        <TestimonialSection />
        <LatestPost />
    </main>
</template>
