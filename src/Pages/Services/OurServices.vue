<template>
    <div>
        <section class="pt-20 wrapper">
            <header class="text-center pb-6 flex items-center justify-center">
                <div class="sm:w-2/3">
                    <span class="text-[var(--primary-dark)] font-semibold">
                        // Why Choose Us?
                    </span>
                    <h2 class="mb-4 capitalize">
                        <strong><i>Elevate</i></strong> Your
                        <strong><i>Brand</i></strong> With Our
                        <strong><i>Expert Digital</i></strong> Blend And
                        <strong><i>Services</i></strong>
                    </h2>
                    <p>
                        Lorem ipsum dolor sit amet consectetur. Maecenas posuere
                        fusce neque porta tempor donec. Accumsan lacus ultricies
                        viverra orci.
                    </p>
                </div>
            </header>

            <div class="flex items-start gap-20 justify-center">
                <ul class="text-center">
                    <li class="font-bold text-zinc-500 mb-2">
                        + Brand Strategy
                    </li>
                    <li class="font-bold text-zinc-500 mb-2">
                        + Brand Strategy
                    </li>
                    <li class="font-bold text-zinc-500 mb-2">
                        + Brand Strategy
                    </li>
                </ul>

                <ul class="text-center">
                    <li class="font-bold text-zinc-500 mb-2">
                        + Brand Strategy
                    </li>
                    <li class="font-bold text-zinc-500 mb-2">
                        + Brand Strategy
                    </li>
                    <li class="font-bold text-zinc-500 mb-2">
                        + Brand Strategy
                    </li>
                </ul>
            </div>

            <div class="flex flex-col-reverse gap-8 lg:gap-0 lg:flex-row items-center justify-between pt-10">
                <div class="flex gap-4 items-start justify-between relative">
                    <div class="lg:rotate-90 flex items-center gap-6">
                        <small class="lg:rotate-180">FOLLOW</small>
                        <div class="h-[1px] w-[50px] bg-zinc-700"></div>
                        <RouterLink to="/" class="lg:rotate-270">
                            <svg
                                width="18"
                                height="20"
                                viewBox="0 0 18 20"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M10.7422 10.6851H8.10547V18.5601H4.58984V10.6851H1.70703V7.45068H4.58984V4.95459C4.58984 2.14209 6.27734 0.560059 8.84375 0.560059C10.0742 0.560059 11.375 0.806152 11.375 0.806152V3.5835H9.93359C8.52734 3.5835 8.10547 4.42725 8.10547 5.34131V7.45068H11.2344L10.7422 10.6851Z"
                                    fill="black"
                                />
                            </svg>
                        </RouterLink>

                        <RouterLink to="/" class="lg:rotate-270">
                            <svg
                                width="17"
                                height="17"
                                viewBox="0 0 17 17"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M4.44922 16.3101H1.17969V5.79834H4.44922V16.3101ZM2.79688 4.39209C1.77734 4.39209 0.933594 3.51318 0.933594 2.4585C0.933594 1.43896 1.77734 0.595215 2.79688 0.595215C3.85156 0.595215 4.69531 1.43896 4.69531 2.4585C4.69531 3.51318 3.85156 4.39209 2.79688 4.39209ZM16.6484 16.3101H13.4141V11.2124C13.4141 9.98193 13.3789 8.43506 11.6914 8.43506C10.0039 8.43506 9.75781 9.73584 9.75781 11.1069V16.3101H6.48828V5.79834H9.61719V7.23975H9.65234C10.1094 6.43115 11.1641 5.55225 12.7461 5.55225C16.0508 5.55225 16.6836 7.73193 16.6836 10.5444V16.3101H16.6484Z"
                                    fill="black"
                                />
                            </svg>
                        </RouterLink>

                        <RouterLink to="/" class="lg:rotate-270">
                            <svg
                                width="17"
                                height="17"
                                viewBox="0 0 17 17"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M8.80859 4.51709C11.0234 4.51709 12.8516 6.34521 12.8516 8.56006C12.8516 10.8101 11.0234 12.603 8.80859 12.603C6.55859 12.603 4.76562 10.8101 4.76562 8.56006C4.76562 6.34521 6.55859 4.51709 8.80859 4.51709ZM8.80859 11.1968C10.25 11.1968 11.4102 10.0366 11.4102 8.56006C11.4102 7.11865 10.25 5.9585 8.80859 5.9585C7.33203 5.9585 6.17188 7.11865 6.17188 8.56006C6.17188 10.0366 7.36719 11.1968 8.80859 11.1968ZM13.9414 4.37646C13.9414 4.90381 13.5195 5.32568 12.9922 5.32568C12.4648 5.32568 12.043 4.90381 12.043 4.37646C12.043 3.84912 12.4648 3.42725 12.9922 3.42725C13.5195 3.42725 13.9414 3.84912 13.9414 4.37646ZM16.6133 5.32568C16.6836 6.62646 16.6836 10.5288 16.6133 11.8296C16.543 13.0952 16.2617 14.1851 15.3477 15.1343C14.4336 16.0483 13.3086 16.3296 12.043 16.3999C10.7422 16.4702 6.83984 16.4702 5.53906 16.3999C4.27344 16.3296 3.18359 16.0483 2.23438 15.1343C1.32031 14.1851 1.03906 13.0952 0.96875 11.8296C0.898438 10.5288 0.898438 6.62646 0.96875 5.32568C1.03906 4.06006 1.32031 2.93506 2.23438 2.021C3.18359 1.10693 4.27344 0.825684 5.53906 0.755371C6.83984 0.685059 10.7422 0.685059 12.043 0.755371C13.3086 0.825684 14.4336 1.10693 15.3477 2.021C16.2617 2.93506 16.543 4.06006 16.6133 5.32568ZM14.9258 13.2007C15.3477 12.1812 15.2422 9.72021 15.2422 8.56006C15.2422 7.43506 15.3477 4.97412 14.9258 3.91943C14.6445 3.25146 14.1172 2.68896 13.4492 2.44287C12.3945 2.021 9.93359 2.12646 8.80859 2.12646C7.64844 2.12646 5.1875 2.021 4.16797 2.44287C3.46484 2.72412 2.9375 3.25146 2.65625 3.91943C2.23438 4.97412 2.33984 7.43506 2.33984 8.56006C2.33984 9.72021 2.23438 12.1812 2.65625 13.2007C2.9375 13.9038 3.46484 14.4312 4.16797 14.7124C5.1875 15.1343 7.64844 15.0288 8.80859 15.0288C9.93359 15.0288 12.3945 15.1343 13.4492 14.7124C14.1172 14.4312 14.6797 13.9038 14.9258 13.2007Z"
                                    fill="black"
                                />
                            </svg>
                        </RouterLink>
                    </div>
                </div>
                <div class="h-100 xl:h-130 w-[90%] lg:w-3/4 relative">
                    <!-- Navigation Button -->
                    <div
                        class="bg-[var(--secondary-color)] rounded-full px-2 py-8 w-fit absolute translate-y-[70%] -translate-x-[50%] z-50 border-[15px] border-white cursor-pointer"
                        @click="changeImage"
                    >
                        <svg
                            width="54"
                            height="54"
                            viewBox="0 0 54 54"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M40.6568 32.4675L26.9993 46.125L13.3418 32.4675"
                                stroke="white"
                                stroke-width="3"
                                stroke-miterlimit="10"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                            <path
                                d="M27 7.875V45.7425"
                                stroke="white"
                                stroke-width="3"
                                stroke-miterlimit="10"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                        </svg>
                    </div>

                    <!-- Image with Transition -->
                    <transition name="fade-bounce" mode="out-in">
                        <img
                            :src="currentImage"
                            class="h-full w-full object-cover"
                            alt="Dynamic Image"
                            :key="currentImage"
                        />
                    </transition>
                </div>
            </div>
        </section>

        <section class="wrapper py-20">
            <header class="text-center pb-6 flex items-center justify-center">
                <div class="sm:w-2/3">
                    <span class="text-[var(--primary-dark)] font-semibold">
                        // Exclusive Services
                    </span>
                    <h2 class="mb-4 capitalize">
                        To Provide Digital
                        <strong><i>Solutions</i></strong>
                    </h2>
                    <p>
                        Lorem ipsum dolor sit amet consectetur. Maecenas posuere
                        fusce neque porta tempor donec. Accumsan lacus ultricies
                        viverra orci.
                    </p>
                </div>
            </header>

            <article
                class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                <div
                    v-for="service in services"
                    :key="service.id"
                    class="card shadow-[4px_4px_24px_0px_#81818114] border border-[#E5E5E5] p-5 rounded-xl"
                >
                    <img :src="service.icon" class="w-10" alt="Service Icon" />
                    <h5 class="my-3">{{ service.title }}</h5>
                    <p class="mb-3">{{ service.description }}</p>
                    <RouterLink
                        :to="service.link"
                        class="text-[#CA8A04] font-bold text-[14px] flex items-center gap-1"
                    >
                        View Service
                        <svg
                            width="21"
                            height="20"
                            viewBox="0 0 21 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M17.4467 10H4.11328M17.4467 10L12.4467 5M17.4467 10L12.4467 15"
                                stroke="#CA8A04"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                        </svg>
                    </RouterLink>
                </div>
            </article>
        </section>
    </div>
</template>

<script setup>
import { ref, computed } from "vue";
import img1 from '../../assets/svgs/idea.svg';

const images = [
    "https://images.pexels.com/photos/207896/pexels-photo-207896.jpeg?auto=compress&cs=tinysrgb&w=1600",
    "https://images.pexels.com/photos/3184423/pexels-photo-3184423.jpeg?auto=compress&cs=tinysrgb&w=1600",
    "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?auto=compress&cs=tinysrgb&w=1600",
];

const currentIndex = ref(0);
const changeImage = () => {
    currentIndex.value = (currentIndex.value + 1) % images.length;
};

const currentImage = computed(() => images[currentIndex.value]);

const services = [
    {
        id: 1,
        title: "Digital Strategy Development",
        description: "We align your business goals with cutting-edge digital strategies to ensure long-term success.",
        icon: img1,
        link: "/service_detail",
    },
    {
        id: 2,
        title: "UI/UX Design",
        description: "We create user-friendly and visually appealing designs that enhance user engagement and experience.",
        icon: img1,
        link: "/service_detail",
    },
    {
        id: 3,
        title: "SEO & Marketing",
        description: "Boost your online visibility with our expert SEO strategies and digital marketing solutions.",
        icon: img1,
        link: "/service_detail",
    },
    {
        id: 4,
        title: "Digital Strategy Development",
        description: "We align your business goals with cutting-edge digital strategies to ensure long-term success.",
        icon: img1,
        link: "/service_detail",
    },
    {
        id: 5,
        title: "UI/UX Design",
        description: "We create user-friendly and visually appealing designs that enhance user engagement and experience.",
        icon: img1,
        link: "/service_detail",
    },
    {
        id: 6,
        title: "SEO & Marketing",
        description: "Boost your online visibility with our expert SEO strategies and digital marketing solutions.",
        icon: img1,
        link: "/service_detail",
    }
];
</script>


<style scoped>
    .fade-bounce-enter-active,
    .fade-bounce-leave-active {
        transition: opacity 0.3s ease-in-out, transform 0.3s ease-in-out;
    }
    .fade-bounce-enter-from {
        opacity: 0;
        transform: scale(0.95) translateY(-10px);
    }
    .fade-bounce-enter-to {
        opacity: 1;
        transform: scale(1) translateY(0);
    }
    .fade-bounce-leave-from {
        opacity: 1;
        transform: scale(1);
    }
    .fade-bounce-leave-to {
        opacity: 0;
        transform: scale(1.05) translateY(10px);
    }
</style>