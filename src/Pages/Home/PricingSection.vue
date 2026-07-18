<template>
    <div>
        <section class="wrapper pt-20 pb-10">
            <header
                class="mb-10 sm:mb-30 flex items-center justify-center overflow-hidden"
            >
                <div class="md:w-1/2 text-center">
                    <span class="text-[var(--primary-dark)] font-semibold">
                        // Our Pricing
                    </span>
                    <h2 v-letter-animate class="mb-4">
                        <strong class="italic mr-2">No</strong>
                        <strong class="italic mr-2">Hidden</strong>
                        <span class="mr-2">Fees,</span>
                        <span class="mr-2">Just</span>
                        <br />
                        <span class="mr-2">Simplified</span>
                        <strong class="italic">Pricing</strong>
                    </h2>
                    <p>
                        Lorem ipsum dolor sit amet consectetur. Maecenas posuere
                        fusce neque porta tempor donec. Accumsan lacus ultricies
                        viverra orci.
                    </p>
                </div>
            </header>

            <article
                class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-start will-change-transform"
            >
                <div
                    v-for="(plan, index) in pricingPlans"
                    :key="index"
                    :class="[
                        'px-5 py-15 rounded-3xl will-change-transform card',
                        plan.highlighted
                            ? 'bg-[#4F46E5] text-white lg:-mt-20'
                            : 'bg-black text-white',
                    ]"
                >
                    <header class="card-header mb-4">
                        <h5>{{ plan.title }}</h5>
                        <h2 class="font-bold mt-2 mb-1">{{ plan.price }}</h2>
                        <p>{{ plan.description }}</p>
                        <button
                            class="w-full py-3 px-5 font-semibold rounded-full mt-4 cursor-pointer"
                            :class="
                                plan.highlighted
                                    ? 'bg-white text-[#4F46E5]'
                                    : 'bg-[#4F46E5] text-white'
                            "
                        >
                            Get Started
                        </button>
                    </header>

                    <div class="card-body">
                        <h5>{{ plan.featuresTitle }}</h5>
                        <p>{{ plan.featuresSubtitle }}</p>
                        <ul>
                            <li
                                class="flex items-center gap-1 mt-3"
                                v-for="(feature, i) in plan.features"
                                :key="i"
                            >
                                <svg
                                    width="16"
                                    height="17"
                                    viewBox="0 0 16 17"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M0 8.5C-1.54102e-08 9.53416 0.203693 10.5582 0.599449 11.5136C0.995204 12.4691 1.57527 13.3372 2.30653 14.0685C3.0378 14.7997 3.90593 15.3798 4.86137 15.7756C5.81681 16.1713 6.84084 16.375 7.875 16.375C8.90916 16.375 9.93319 16.1713 10.8886 15.7756C11.8441 15.3798 12.7122 14.7997 13.4435 14.0685C14.1747 13.3372 14.7548 12.4691 15.1506 11.5136C15.5463 10.5582 15.75 9.53416 15.75 8.5C15.75 7.46584 15.5463 6.44181 15.1506 5.48637C14.7548 4.53093 14.1747 3.6628 13.4435 2.93153C12.7122 2.20027 11.8441 1.6202 10.8886 1.22445C9.93319 0.828693 8.90916 0.625 7.875 0.625C6.84084 0.625 5.81681 0.828693 4.86137 1.22445C3.90593 1.6202 3.0378 2.20027 2.30653 2.93153C1.57527 3.6628 0.995204 4.53093 0.599449 5.48637C0.203693 6.44181 -1.54102e-08 7.46584 0 8.5Z"
                                        fill="#BEF264"
                                    />
                                    <path
                                        d="M5.25 8.5L7 10.25L10.5 6.75"
                                        stroke="#1E1E1E"
                                        stroke-width="2"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                </svg>
                                {{ feature }}
                            </li>
                        </ul>
                    </div>
                </div>
            </article>
        </section>
    </div>
</template>

<script setup>
    import { ref } from "vue";

    const pricingPlans = ref([
        {
            title: "Build A Website",
            price: "£380",
            description:
                "Let's bring your vision to life with a custom-designed website that perfectly represents your brand.",
            featuresTitle: "1 WordPress Website",
            featuresSubtitle: "Everything in our plan...",
            features: [
                "Custom design tailored sites.",
                "Responsive layout for all.",
                "SEO optimization for visibility.",
                "Fast loading speeds.",
                "Secure setup procedures.",
                "Domain, hosting assistance.",
                "User-friendly navigation ensured.",
                "Integrated essential features.",
            ],
            highlighted: false,
        },
        {
            title: "Build A Website",
            price: "£380",
            description:
                "Let's bring your vision to life with a custom-designed website that perfectly represents your brand.",
            featuresTitle: "1 WordPress Website",
            featuresSubtitle: "Everything in our plan...",
            features: [
                "Custom design tailored sites.",
                "Responsive layout for all.",
                "SEO optimization for visibility.",
                "Fast loading speeds.",
                "Secure setup procedures.",
                "Domain, hosting assistance.",
                "User-friendly navigation ensured.",
                "Integrated essential features.",
            ],
            highlighted: true, // This one is the standout card
        },
        {
            title: "Build A Website",
            price: "£380",
            description:
                "Let's bring your vision to life with a custom-designed website that perfectly represents your brand.",
            featuresTitle: "1 WordPress Website",
            featuresSubtitle: "Everything in our plan...",
            features: [
                "Custom design tailored sites.",
                "Responsive layout for all.",
                "SEO optimization for visibility.",
                "Fast loading speeds.",
                "Secure setup procedures.",
                "Domain, hosting assistance.",
                "User-friendly navigation ensured.",
                "Integrated essential features.",
            ],
            highlighted: false,
        },
    ]);
</script>

<style scoped>
</style>