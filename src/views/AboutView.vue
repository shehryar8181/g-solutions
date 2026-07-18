<script setup>
    import CommonHeroSection from "../components/CommonHeroSection.vue";
    import SecondSectionDummy from "../Pages/About/SecondSectionDummy.vue";
    import ChooseSection from "../Pages/About/ChooseSection.vue";
    import WhoWeAre from "../Pages/About/WhoWeAre.vue";
    import AwardsSection from "../Pages/About/AwardsSection.vue";
    import CardImage from "../components/CardImage.vue";
    import TeamSection from "../components/TeamSection.vue";
</script>

<template>
    <CommonHeroSection subHeading="//Learn More" heading="About" bold="Us" />
    <SecondSectionDummy />
    <ChooseSection />
    <WhoWeAre />
    <AwardsSection />
    <CardImage />
    <TeamSection />
</template>