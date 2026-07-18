<template>
    <section
        class="wrapper flex flex-col lg:flex-row gap-10 items-stretch pt-20"
    >
        <div class="lg:w-1/2">
            <div>
                <span class="text-[var(--primary-dark)] font-semibold"
                    >// About Dummy</span
                >
                <h2 class="mb-4 capitalize">
                    Our <strong><i>Story</i></strong> the
                    <strong><i>Journey</i></strong>
                    <br class="hidden md:block" />
                    That Shaped Our
                    <br class="hidden md:block" />
                    <strong><i>Success</i></strong>
                </h2>
            </div>

            <div class="flex items-end">
                <div class="border-r border-[#a3a3a3c5] pe-4">
                    <p>
                        Founded in 2015, Agentise is a digital agency with a
                        mission to transform ideas in impactful digital
                        experiences.
                    </p>

                    <ul class="my-4">
                        <li class="mb-2">+   Custom Website Design</li>
                        <li class="mb-2">+   Responsive Web Development</li>
                        <li class="mb-2">+   E-Commerce Solutions</li>
                    </ul>

                    <div class="mt-5">
                        <CommonButton text="Explore Services" to="" />
                    </div>
                </div>

                <div class="flex flex-col items-start px-5 hidden sm:block">
                    <h2 class="font-bold text-zinc-600">4.9</h2>
                    <span class="text-[16px] text-zinc-600 font-bold whitespace-nowrap"
                        >(2.5k+ Average Reviews)</span
                    >
                </div>
            </div>
        </div>

        <div class="w-full lg:w-1/2">
            <img
                src="../../assets/svgs/HeroAboutus.svg"
                class="w-full h-100 lg:h-full object-cover"
                alt=""
            />
        </div>
    </section>
</template>

<script setup>
    import CommonButton from "@/components/CommonButton.vue";
</script>

<style scoped>
</style>