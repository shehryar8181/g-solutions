<template>
    <div>
        <section class="testimonial_section py-10">
            <header
                class="wrapper relative z-10 mb-10 flex flex-wrap gap-7 items-center justify-between"
            >
                <div class="sm:w-2/3">
                    <span class="text-[var(--primary-dark)] font-semibold">
                        // Elevate & Unlock
                    </span>
                    <h2 v-letter-animate class="mb-4 capitalize">
                        <span class="mr-2">We</span> <span class="mr-2">can</span>
                        <strong class="mr-2 italic">Take</strong> <span class="mr-2">Your</span>
                        <strong class="mr-2"
                            >Businiess
                        </strong>
                        <br class="hidden md:block" />
                        <span class="mr-2">To</span> <span class="mr-2">the</span> <span class="mr-2">next</span>
                        <strong class="mr-2 italic">level</strong>
                    </h2>
                    <p>
                        Lorem ipsum dolor sit amet consectetur. Maecenas posuere
                        fusce neque porta tempor donec. Accumsan lacus ultricies
                        viverra orci.
                    </p>
                </div>

                <div
                    class="bg-[var(--secondary-dark)] py-4 px-9 rounded-lg h-30 flex items-center justify-center text-center w-fit text-white"
                >
                    <h3
                        class="text-3xl mb-0 font-bold flex flex-col items-center"
                    >
                        520,000+
                        <small class="text-[14px] font-normal"
                            >satisfied customer count</small
                        >
                    </h3>
                </div>
            </header>

            <swiper
                :modules="[Autoplay]"
                :slides-per-view="1"
                :space-between="20"
                :loop="true"
                :breakpoints="{
                     450: { slidesPerView: 1 },
                    640: { slidesPerView: 1.7 },
                    768: { slidesPerView: 2.8 },
                    1024: { slidesPerView: 4.3 },
                }"
                class="pb-20!"
            >
                <swiper-slide
                    v-for="(review, index) in testimonials"
                    :key="index"
                    class="border border-[#E2E8F0] rounded-xl p-5"
                >
                    <svg
                        width="32"
                        height="24"
                        viewBox="0 0 32 24"
                        fill="#ababab"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M29.3647 0.706055H22.5882L18.0706 9.74135V23.2943H31.6235V9.74135H24.8471L29.3647 0.706055ZM11.2941 0.706055H4.51765L0 9.74135V23.2943H13.5529V9.74135H6.77647L11.2941 0.706055Z"
                            fill="#ababab"
                        />
                    </svg>

                    <p class="mt-3 mb-10">
                        {{ review.para }}
                    </p>
                    <h6 class="font-bold flex flex-col items-start mb-3">
                        {{ review.name }}
                        <small class="text-[12px] text-zinc-500">{{
                            review.type
                        }}</small>
                    </h6>
                    <div class="flex gap-1">
                        <img src="../assets/svgs/RatingIcon.svg" alt="" />
                        <img src="../assets/svgs/RatingStars.svg" alt="" />
                    </div>
                </swiper-slide>
            </swiper>
        </section>
    </div>
</template>

<script setup>
    import { ref } from "vue";
    import { Swiper, SwiperSlide } from "swiper/vue";
    import { Navigation, Autoplay } from "swiper/modules";

    // Import Swiper styles
    import "swiper/css";
    import "swiper/css/navigation";

    const testimonials = ref([
        {
            para: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse condimentum lacinia metus, id commodo augue sollicitudin at. ",
            name: "Shehryar Shahid",
            type: "Customer",
        },

        {
            para: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse condimentum lacinia metus, id commodo augue sollicitudin at. ",
            name: "Shehryar Shahid",
            type: "Customer",
        },

        {
            para: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse condimentum lacinia metus, id commodo augue sollicitudin at. ",
            name: "Shehryar Shahid",
            type: "Customer",
        },

        {
            para: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse condimentum lacinia metus, id commodo augue sollicitudin at. ",
            name: "Shehryar Shahid",
            type: "Customer",
        },

        {
            para: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse condimentum lacinia metus, id commodo augue sollicitudin at. ",
            name: "Shehryar Shahid",
            type: "Customer",
        },

        {
            para: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse condimentum lacinia metus, id commodo augue sollicitudin at. ",
            name: "Shehryar Shahid",
            type: "Customer",
        },

        {
            para: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse condimentum lacinia metus, id commodo augue sollicitudin at. ",
            name: "Shehryar Shahid",
            type: "Customer",
        },

        {
            para: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse condimentum lacinia metus, id commodo augue sollicitudin at. ",
            name: "Shehryar Shahid",
            type: "Customer",
        },

        {
            para: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse condimentum lacinia metus, id commodo augue sollicitudin at. ",
            name: "Shehryar Shahid",
            type: "Customer",
        },  
    ]);
</script>

<style scoped>
    .swiper-slide-active {
        background-color: #000;
        color: #fff;
        transition: all ease 1s;
        position: relative;
    }

    .swiper-slide-active::after {
        content: "";
        position: absolute;
        bottom: 0;
        right: 0;
        height: 100px;
        width: 100px;
        border-radius: 50%;
        background-color: #fff;
        filter: blur(50px);
    }

    .swiper-slide-active::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        height: 100px;
        width: 100px;
        border-radius: 50%;
        background-color: #fff;
        filter: blur(50px);
    }
    
</style>