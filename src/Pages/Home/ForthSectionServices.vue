<template>
    <main>
        <!-- Services Section -->
        <section class="wrapper py-15">
            <header class="text-center pb-6 flex items-center justify-center">
                <div class="md:w-2/3 overflow-hidden">
                    <span class="text-[var(--primary-dark)] font-semibold">
                        // Elevate & Unlock
                    </span>
                    <h2 v-letter-animate class="mb-4">
                        <strong class="me-2 italic"><i>Empowering</i></strong> <span class="me-2">Your</span>
                        <strong class="me-2 italic"><i>Business</i></strong> <span class="me-2">With</span>
                        <strong class="me-2 italic"><i>Our</i></strong> <span class="me-2">Services</span>
                    </h2>
                    <p ref="description">
                        Lorem ipsum dolor sit amet consectetur. Maecenas posuere
                        fusce neque porta tempor donec. Accumsan lacus ultricies
                        viverra orci.
                    </p>
                </div>
            </header>

            <div class="md:flex gap-10 sm:mt-10 items-center">
                <aside class="md:w-1/2 ">
                    <ul role="list" >
                        <li
                        ref="list"
                            v-for="(service, index) in services"
                            :key="index"
                            @mouseover="setActiveImage(index)"
                            @click="setActiveImage(index)"
                            :class="{ active: activeIndex === index }"
                            class="relative flex items-start justify-between w-full list-none border-b border-b-[#e3e3e3] cursor-pointer py-7 opacity-40"
                            :aria-label="`Select ${service.name}`"
                        >
                            <div class="flex gap-6 items-start">
                                <img
                                    src="../../assets/svgs/HeroService.svg"
                                    class="pt-2"
                                    width="35"
                                    :alt="`${service.name} icon`"
                                    loading="lazy"
                                />
                                <div class="w-[70%] lg:w-[50%]">
                                    <h3 class="mb-1">{{ service.name }}</h3>
                                    <p>{{ service.desc }}</p>
                                </div>
                            </div>

                            <div>
                                <div
                                    class="icon p-2 rounded-full rotate-45 bg-[#e7e7e7] transition-all duration-1000 ease-in-out"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="#000"
                                        width="16"
                                        viewBox="0 0 24 24"
                                        strokeWidth="30"
                                        stroke="#000"
                                        className="size-6"
                                        aria-hidden="true"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </li>
                    </ul>
                </aside>

                <!-- Right Portion: Image Display -->
                <div class="hidden md:flex justify-center w-1/2 outline-0">
                    <transition name="fade" mode="out-in">
                        <RouterLink
                            class="image aspect-[1/1.2] md:h-[360px] lg:h-[400px] xl:h-[450px] 3xl:h-[550px] -rotate-20 overflow-hidden outline-0"
                            :to="services[activeIndex].route"
                            :key="activeImage"
                            :aria-label="`Explore ${services[activeIndex].name}`"
                        >
                            <img
                                ref="img"
                                :key="activeImage"
                                :src="activeImage"
                                :alt="`${services[activeIndex].name} image`"
                                class="h-full w-full relative outline-0"
                                loading="lazy"
                            />
                        </RouterLink>
                    </transition>
                </div>
            </div>
        </section>

        <!-- Partners Section -->
        <section>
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
    </main>
</template>

<script setup>
    import { ref, computed, onMounted } from "vue";

    const services = ref([
        {
            name: "Brand Strategy",
            desc: "Crafting distinctive placing resonate ensuring your brand stands out and a lasting impression.",
            image: "https://images.unsplash.com/photo-1734615106647-937d3996caf2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3fHx8ZW58MHx8fHx8",
        },
        {
            name: "UI/UX Design",
            desc: "Crafting distinctive placing resonate ensuring your brand stands out and a lasting impression.",
            image: "https://images.unsplash.com/photo-1734639430017-5756ea7fec63?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4fHx8ZW58MHx8fHx8",
        },
        {
            name: "Web Development",
            desc: "Crafting distinctive placing resonate ensuring your brand stands out and a lasting impression.",
            image: "https://images.unsplash.com/photo-1734615106647-937d3996caf2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3fHx8ZW58MHx8fHx8",
        },
        {
            name: "Digital Marketing",
            desc: "Crafting distinctive placing resonate ensuring your brand stands out and a lasting impression.",
            image: "https://images.unsplash.com/photo-1734639430017-5756ea7fec63?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4fHx8ZW58MHx8fHx8",
        },
    ]);

    const activeIndex = ref(0);
    const activeImage = ref(services.value[0].image);

    const setActiveImage = (index) => {
        activeIndex.value = index;
        activeImage.value = services.value[index].image;
    };

    onMounted(() => {
        setActiveImage(0);
    });

    const text = "Innovation * Crafting";
    const partners = Array(3).fill({ text });
    const partnersLoop = computed(() => [...partners, ...partners]);
</script>

<style scoped>
    li.active,
    li:hover { 
        opacity: 1 !important;
        transition: opacity ease .4s;
    }


    li.active .icon,
    li:hover .icon {
        background-color: var(--primary-dark);
        rotate: 0deg;
    }

    .fade-enter-active,
    .fade-leave-active {
        transition: opacity 0.4s ease, scale 0.4s ease, rotate 0.4s ease;
    }

    .fade-enter-from,
    .fade-leave-to {
        opacity: 0;
        scale: 0.8;
        rotate: 0deg;
    }

    .image::after {
        content: "";
        position: absolute;
        bottom: -10px;
        right: -20px;
        height: 150px;
        width: 160px;
        background-color: #39c7ff;
        padding: 2.3rem 0.4rem 0 0;
        text-align: center;
        border-radius: 150px 0 0 0;
        border-top: 20px solid #fff;
        border-left: 20px solid #fff;
    }

    .image::before {
        content: "Explore All Services";
        position: absolute;
        bottom: 0px;
        right: 0px;
        color: #000;
        z-index: 2;
        font-weight: 600;
        height: 70px;
        width: 110px;
        text-align: center;
        rotate: 30deg;
        font-family: "Kanit";
    }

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