<template>
    <div>
        <section class="wrapper bg-zinc-900 relative py-20 text-white">
            <img
                class="grad right-0!"
                src="../../assets/svgs/HeroGrad.svg"
                alt=""
            />
            <header class="pb-6 relative z-10 mb-10">
                <div class="w-full flex justify-between">
                    <div class="w-1/2">
                        <span class="text-[var(--primary-dark)] font-semibold">
                            // Who We Are
                        </span>
                        <h2 class="mb-4 capitalize">
                            Our
                            <strong class="mr-1"><i>Agency</i></strong> Knows
                            <strong class="mx-1"
                                ><i>Work</i>
                                <br class="hidden md:block" />
                            </strong>
                            <strong class="mx-1"><i>Dominates</i></strong> Our
                            Lives
                        </h2>
                        <p>
                            Lorem ipsum dolor sit amet consectetur. Maecenas
                            posuere fusce neque porta tempor donec. Accumsan
                            lacus ultricies viverra orci.
                        </p>
                    </div>

                    <div class="md:grid-cols-2 hidden lg:grid gap-5 justify-between">
                        <div
                            class="h-70 w-65 backdrop-blur-2xl flex flex-col justify-end p-8 pe-12 bg-[#FFFFFF0A]"
                        >
                            <div class="absolute top-3 right-3">
                                <img
                                    src="../../assets/svgs/ArrowWhite.svg"
                                    alt=""
                                />
                            </div>
                            <h1 class="font-semibold lg:text-[6vw] mb-5">26</h1>
                            <span class="font-[100]"
                                >years of agency experience</span
                            >
                        </div>

                        <div
                            class="h-70 w-65 backdrop-blur-2xl flex flex-col justify-end p-8 pe-12 bg-[#FFFFFF0A]"
                        >
                            <div class="absolute top-3 right-3">
                                <img
                                    src="../../assets/svgs/ArrowYellow.svg"
                                    alt=""
                                />
                            </div>
                            <h1 class="font-semibold lg:text-[6vw] mb-5 stroke">
                                26
                            </h1>
                            <span class="font-[100]"
                                >years of agency experience</span
                            >
                        </div>
                    </div>
                </div>
            </header>

            <article>
                <div class="flex justify-between gap-5">
                    <img
                        src="../../assets/svgs/Choose1.svg"
                        class="h-120 w-full md:w-120 object-cover"
                        alt=""
                    />

                    <div class="hidden lg:grid md:grid-cols-2 2xl:grid-cols-3 gap-5 justify-between">
                        <div
                            class="h-70 backdrop-blur-2xl flex flex-col justify-end p-8 pe-12 bg-[#FFFFFF0A]"
                        >
                            <div class="absolute top-3 right-3">
                                <img
                                    src="../../assets/svgs/ArrowYellow.svg"
                                    alt=""
                                />
                            </div>
                            <h1 class="font-semibold lg:text-[6vw] mb-5">26</h1>
                            <span class="font-[100]"
                                >years of agency experience</span
                            >
                        </div>

                        <div
                            class="h-70 backdrop-blur-2xl flex flex-col justify-end p-8 pe-12 bg-[#FFFFFF0A]"
                        >
                            <div class="absolute top-3 right-3">
                                <img
                                    src="../../assets/svgs/ArrowWhite.svg"
                                    alt=""
                                />
                            </div>
                            <h1 class="font-semibold lg:text-[6vw] mb-5 stroke">
                                26
                            </h1>
                            <span class="font-[100]"
                                >years of agency experience</span
                            >
                        </div>

                        <div
                            class="flex gap-4 items-start justify-between relative"
                        >
                                <img
                                    src="../../assets/svgs/NavigateArrow.svg"
                                    class="w-[80px]"
                                    alt=""
                                />
                            <div
                                class="2xl:rotate-90 flex items-center  gap-6 mt-30"
                            >
                                <small class="2xl:rotate-180">FOLLOW</small>
                                <div class="h-[1px] w-[50px] bg-zinc-300"></div>
                                <RouterLink to="/" class="2xl:rotate-270">
                                    <svg
                                        width="18"
                                        height="20"
                                        viewBox="0 0 18 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M10.7422 10.6851H8.10547V18.5601H4.58984V10.6851H1.70703V7.45068H4.58984V4.95459C4.58984 2.14209 6.27734 0.560059 8.84375 0.560059C10.0742 0.560059 11.375 0.806152 11.375 0.806152V3.5835H9.93359C8.52734 3.5835 8.10547 4.42725 8.10547 5.34131V7.45068H11.2344L10.7422 10.6851Z"
                                            fill="white"
                                        />
                                    </svg>
                                </RouterLink>

                                <RouterLink to="/" class="2xl:rotate-270">
                                    <svg
                                        width="17"
                                        height="17"
                                        viewBox="0 0 17 17"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M4.44922 16.3101H1.17969V5.79834H4.44922V16.3101ZM2.79688 4.39209C1.77734 4.39209 0.933594 3.51318 0.933594 2.4585C0.933594 1.43896 1.77734 0.595215 2.79688 0.595215C3.85156 0.595215 4.69531 1.43896 4.69531 2.4585C4.69531 3.51318 3.85156 4.39209 2.79688 4.39209ZM16.6484 16.3101H13.4141V11.2124C13.4141 9.98193 13.3789 8.43506 11.6914 8.43506C10.0039 8.43506 9.75781 9.73584 9.75781 11.1069V16.3101H6.48828V5.79834H9.61719V7.23975H9.65234C10.1094 6.43115 11.1641 5.55225 12.7461 5.55225C16.0508 5.55225 16.6836 7.73193 16.6836 10.5444V16.3101H16.6484Z"
                                            fill="white"
                                        />
                                    </svg>
                                </RouterLink>

                                <RouterLink to="/" class="2xl:rotate-270">
                                    <svg
                                        width="17"
                                        height="17"
                                        viewBox="0 0 17 17"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M8.80859 4.51709C11.0234 4.51709 12.8516 6.34521 12.8516 8.56006C12.8516 10.8101 11.0234 12.603 8.80859 12.603C6.55859 12.603 4.76562 10.8101 4.76562 8.56006C4.76562 6.34521 6.55859 4.51709 8.80859 4.51709ZM8.80859 11.1968C10.25 11.1968 11.4102 10.0366 11.4102 8.56006C11.4102 7.11865 10.25 5.9585 8.80859 5.9585C7.33203 5.9585 6.17188 7.11865 6.17188 8.56006C6.17188 10.0366 7.36719 11.1968 8.80859 11.1968ZM13.9414 4.37646C13.9414 4.90381 13.5195 5.32568 12.9922 5.32568C12.4648 5.32568 12.043 4.90381 12.043 4.37646C12.043 3.84912 12.4648 3.42725 12.9922 3.42725C13.5195 3.42725 13.9414 3.84912 13.9414 4.37646ZM16.6133 5.32568C16.6836 6.62646 16.6836 10.5288 16.6133 11.8296C16.543 13.0952 16.2617 14.1851 15.3477 15.1343C14.4336 16.0483 13.3086 16.3296 12.043 16.3999C10.7422 16.4702 6.83984 16.4702 5.53906 16.3999C4.27344 16.3296 3.18359 16.0483 2.23438 15.1343C1.32031 14.1851 1.03906 13.0952 0.96875 11.8296C0.898438 10.5288 0.898438 6.62646 0.96875 5.32568C1.03906 4.06006 1.32031 2.93506 2.23438 2.021C3.18359 1.10693 4.27344 0.825684 5.53906 0.755371C6.83984 0.685059 10.7422 0.685059 12.043 0.755371C13.3086 0.825684 14.4336 1.10693 15.3477 2.021C16.2617 2.93506 16.543 4.06006 16.6133 5.32568ZM14.9258 13.2007C15.3477 12.1812 15.2422 9.72021 15.2422 8.56006C15.2422 7.43506 15.3477 4.97412 14.9258 3.91943C14.6445 3.25146 14.1172 2.68896 13.4492 2.44287C12.3945 2.021 9.93359 2.12646 8.80859 2.12646C7.64844 2.12646 5.1875 2.021 4.16797 2.44287C3.46484 2.72412 2.9375 3.25146 2.65625 3.91943C2.23438 4.97412 2.33984 7.43506 2.33984 8.56006C2.33984 9.72021 2.23438 12.1812 2.65625 13.2007C2.9375 13.9038 3.46484 14.4312 4.16797 14.7124C5.1875 15.1343 7.64844 15.0288 8.80859 15.0288C9.93359 15.0288 12.3945 15.1343 13.4492 14.7124C14.1172 14.4312 14.6797 13.9038 14.9258 13.2007Z"
                                            fill="white"
                                        />
                                    </svg>
                                </RouterLink>
                            </div>
                        </div>
                    </div>
                </div>

                <div></div>
            </article>
        </section>
    </div>
</template>

<script setup>
</script>

<style scoped>
    section::after {
        content: "";
        background-image: url("../../assets/svgs/HeroLanding.svg");
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        width: 100%;
        background-position: center;
        background-size: cover;
        pointer-events: none;
    }
</style>