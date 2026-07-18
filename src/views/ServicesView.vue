<script setup>
    import CommonHeroSection from "../components/CommonHeroSection.vue";
    import OurServices from "../Pages/Services/OurServices.vue";
    import CardImage from "@/components/CardImage.vue";
    import TeamSection from "@/components/TeamSection.vue";
</script>

<template>
    <CommonHeroSection subHeading="//What We Do" heading="Our" bold="Services" />
    <OurServices />
    <CardImage />
    <TeamSection />
</template>