<template>
    <section v-if="route.path !== '/'">
        <article class="text-center">
            <div class="overflow-hidden">
                <div class="slide flex items-center space-x-20">
                    <div
                        v-for="(partner, index) in partnersLoop"
                        :key="index"
                        class="flex-shrink-0"
                    >
                        <h2
                            class="font-[400] kanit uppercase text-9xl text-[#E5E5E5]"
                        >
                            {{ partner.text }}
                        </h2>
                    </div>
                </div>
            </div>
        </article>
    </section>
    <footer class="wrapper bg-[#121318] text-white py-16 relative">
        <img class="grad" src="../assets/svgs/HeroGrad.svg" alt="" />
        <div class="mx-auto relative z-20">
            <!-- Top Section -->
            <div class="border-b-4 border-zinc-700 pb-10 w-fit">
                <h2 class="text-4xl! md:text-9xl!">
                    GET IN <strong class="text-white">TOUCH</strong>
                    <span class="inline-block transform ms-4 sm:ms-8">
                        <svg
                            width="6vw"
                            height="6vw"
                            viewBox="0 0 99 98"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M98.3623 0.339844H11.8311V12.3347H77.8792L1.22363 88.9902L9.70801 97.4746L86.3584 20.8242V86.8633H98.3623V0.339844Z"
                                fill="white"
                            />
                        </svg>
                    </span>
                </h2>
            </div>

            <!-- Footer Grid -->
            <div
                class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-10 border-b-2 border-zinc-700"
            >
                <!-- Column 1 -->
                <div class="border-r-2 border-zinc-700">
                    <h3 class="text-xl font-bold mb-3">DUMMY</h3>
                    <p class="text-gray-400 text-sm pb-10">
                        Lorem ipsum dolor sit amet consectetur adipiscing.
                    </p>
                </div>

                <!-- Column 2 -->
                <div class="border-r-2 border-zinc-700">
                    <h3 class="text-xl font-bold mb-3">CONTACT</h3>
                    <p class="text-gray-400 text-sm pb-4">(888) 456 7890</p>
                    <p class="text-gray-400 text-sm pb-4">info@example.com</p>

                    <h3 class="text-xl font-bold mt-6 mb-3">ADDRESS</h3>
                    <p class="text-gray-400 text-sm pb-10">
                        410 Sandtown,<br />
                        California 94001, USA
                    </p>
                </div>

                <!-- Column 3 -->
                <div class="border-r-2 border-zinc-700">
                    <h3 class="text-xl font-bold mb-3">QUICK LINKS</h3>
                    <ul class="text-gray-400 text-sm space-y-2 pb-10">
                        <li class="mb-4">
                            <a href="#" class="hover:text-white">Home</a>
                        </li>
                        <li class="mb-4">
                            <a href="#" class="hover:text-white">About</a>
                        </li>
                        <li class="mb-4">
                            <a href="#" class="hover:text-white">Pricing</a>
                        </li>
                        <li class="mb-4">
                            <a href="#" class="hover:text-white">Blog</a>
                        </li>
                        <li class="mb-4">
                            <a href="#" class="hover:text-white">Contact</a>
                        </li>
                    </ul>
                </div>

                <!-- Column 4 -->
                <div>
                    <h3 class="text-xl font-bold mb-3">SERVICES</h3>
                    <ul class="text-gray-400 text-sm space-y-2 pb-10">
                        <li class="mb-4">
                            <a href="#" class="hover:text-white">Consulting</a>
                        </li>
                        <li class="mb-4">
                            <a href="#" class="hover:text-white">Marketing</a>
                        </li>
                        <li class="mb-4">
                            <a href="#" class="hover:text-white">Research</a>
                        </li>
                        <li class="mb-4">
                            <a href="#" class="hover:text-white">Analysis</a>
                        </li>
                    </ul>
                </div>
            </div>

            <!-- Bottom Section -->
            <div
                class="flex flex-col sm:flex-row justify-between items-center text-gray-400 text-sm pt-6"
            >
                <p>Copyright © 2025 | DUMMY</p>
                <div class="flex space-x-4">
                    <a href="#" class="hover:text-white">Facebook</a> |
                    <a href="#" class="hover:text-white">Dribbble</a> |
                    <a href="#" class="hover:text-white">LinkedIn</a> |
                    <a href="#" class="hover:text-white">Instagram</a>
                </div>
            </div>
        </div>
    </footer>
</template>

<script setup>
    import { computed } from "vue";
    import { useRoute } from "vue-router";

    const route = useRoute();

    const text = "Innovation * Crafting";
    const partners = Array(3).fill({ text });
    const partnersLoop = computed(() => [...partners, ...partners]);
</script>


<style scoped>
    .slide {
        display: flex;
        white-space: nowrap;
        animation: slide 30s linear infinite;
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
  