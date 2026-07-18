<template>
    <div>
        <section class="wrapper py-20 overflow-hidden">
            <header class="pb-6 flex items-center justify-center">
                <div class="md:w-1/2 text-center">
                    <span class="text-[var(--primary-dark)] font-semibold">
                        // Transform Strategically
                    </span>
                    <h2 v-letter-animate class="mb-4">
                        <strong class="me-3 italic">Transformation</strong>
                        <span class="me-2">Journey</span> <span class="me-2">With</span> <span class="me-2">Strategic</span>
                        <strong class="me-1 italic">IT</strong> <strong class="me-2 italic">Services</strong>
                    </h2>
                    <p>
                        Lorem ipsum dolor sit amet consectetur. Maecenas posuere
                        fusce neque porta tempor donec. Accumsan lacus ultricies
                        viverra orci.
                    </p>
                </div>
            </header>

            <article
                class="flex flex-col sm:flex-row justify-between items-stretch gap-10 w-full border-b-2 border-[#a3a3a367] py-10 sm:py-20"
                v-for="strategy in strategies"
                :key="strategy"
            >
                <div class="flex justify-between items-stretch gap-10">
                    <h6 class="text-sm text-gray-600 mb-2 w-[20%] hidden sm:block">
                        {{ strategy.number }}
                    </h6>

                    <div class="flex gap-7 flex-col justify-between">
                        <h3 class="font-semibold leading-tight w-[20%]">
                            {{ strategy.heading }}
                        </h3>
                        <h3 class="text-[1rem] xl:text-[1.3rem] 3xl:text-[1.6rem] font-semibold line-clamp-2">
                            {{ strategy.subHeading }}
                        </h3>
                    </div>

                    <div class="flex gap-10 items-stretch">
                        <div class="flex flex-col justify-between">
                            <p class="text-gray-700">
                                {{ strategy.para }}
                            </p>
                            <p class="text-gray-700 mt-6 line-clamp-4">
                                {{ strategy.subPara }}
                            </p>
                        </div>
                    </div>
                </div>

                <div>
                    <img
                        :src="strategy.src"
                        class="w-full sm:w-[500px] h-[250px] object-cover"
                        alt="Service Image"
                    />
                </div>
            </article>
        </section>
    </div>
</template>

<script setup>
    import { ref } from "vue";

    const strategies = ref([
        {
            number: "/001",
            heading: "Choose Service",
            subHeading: "“ GIVING IMPACT TO THE BRAND ON EVERY TOUCH POINT ”",
            para: "Lorem ipsum dolor sit amet, consectetur adipis",
            subPara:
                "incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex",
            src: "https://images.unsplash.com/photo-1740021838495-591f6a2d97fa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8"
        },

        {
            number: "/002",
            heading: "Choose Service",
            subHeading: "“ GIVING IMPACT TO THE BRAND ON EVERY TOUCH POINT ”",
            para: "Lorem ipsum dolor sit amet, consectetur adipis",
            subPara:
                "incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex",
            src: "https://images.unsplash.com/photo-1740021838495-591f6a2d97fa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8"
        },

        {
            number: "/003",
            heading: "Choose Service",
            subHeading: "“ GIVING IMPACT TO THE BRAND ON EVERY TOUCH POINT ”",
            para: "Lorem ipsum dolor sit amet, consectetur adipis",
            subPara:
                "incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex",
            src: "https://images.unsplash.com/photo-1740021838495-591f6a2d97fa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8"
        },
    ]);

</script>

<style scoped>
</style>